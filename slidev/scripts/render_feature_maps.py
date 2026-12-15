"""Regenerate P35 with CPU torch==2.9.1 and torchvision==0.24.1."""

import hashlib
import json
from pathlib import Path

import numpy as np
import torch
import torchvision
from PIL import Image
from torchvision.models import SqueezeNet1_1_Weights, squeezenet1_1
from torchvision.transforms.functional import to_pil_image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'docs/assets/vision_task_apple_reference.jpg'
OUT = ROOT / 'figures'
STAGES = (1, 7, 12)
PANEL = 96
GAP = 6


def activation_image(values):
    low, high = np.percentile(values, [2, 99])
    normalized = np.clip((values - low) / max(high - low, 1e-9), 0, 1)
    start = np.array([9, 35, 45])
    end = np.array([251, 230, 112])
    colors = (start + normalized[..., None] * (end - start)).round().astype('uint8')
    return Image.fromarray(colors).resize((PANEL, PANEL), Image.Resampling.NEAREST)


def forward_trace(model, weights, features, image_tensor, metadata):
    # SqueezeNet1.1 in eval mode: dropout is inactive. Each of the 1,000
    # filters uses all 512 channels at each of the 13×13 locations.
    _, conv, relu, _ = model.classifier
    assert not model.training and conv.kernel_size == (1, 1)
    maps = relu(conv(features))[0]
    assert maps.shape == (1000, 13, 13)
    scores = maps.mean(dim=(1, 2))
    reference = model(image_tensor.unsqueeze(0))[0]
    torch.testing.assert_close(scores, reference, atol=1e-5, rtol=0)
    top = scores.topk(3).indices
    torch.testing.assert_close(top, reference.topk(3).indices)

    checkpoint = Path(torch.hub.get_dir()) / 'checkpoints' / Path(weights.url).name
    digest = hashlib.sha256(checkpoint.read_bytes()).hexdigest()
    if digest != 'b8a52dc049b60e4b6ab68ad0df457362afab8b6304b2febdc1650a5dab4d7e7b':
        raise ValueError('Unexpected SqueezeNet1.1 checkpoint')
    pixel = image_tensor[:, 112, 112]
    transform = weights.transforms()
    rgb = ((pixel * torch.tensor(transform.std) + torch.tensor(transform.mean)) * 255).round().int()
    return {
        'featuresSha256': hashlib.sha256(metadata.encode()).hexdigest(),
        'weightsSha256': digest,
        'device': str(image_tensor.device),
        'normalized': pixel.tolist(),
        'rgb': rgb.tolist(),
        'maxAbsError': (scores - reference).abs().max().item(),
        'scores': scores.tolist(),
        'examples': [
            {'index': i, 'label': weights.meta['categories'][i], 'cells': maps[i].flatten().tolist()}
            for i in top.tolist()
        ],
    }


def save_if_changed(image, path):
    # PNG compression varies between Pillow releases; preserve identical pixels.
    if path.exists():
        with Image.open(path) as previous:
            if np.array_equal(previous, image):
                return
    image.save(path)


def main():
    torch.set_num_threads(1)
    weights = SqueezeNet1_1_Weights.IMAGENET1K_V1
    image = Image.open(SOURCE).convert('RGB')
    transform = weights.transforms()
    input_tensor = transform(image)
    mean = torch.tensor(transform.mean)[:, None, None]
    std = torch.tensor(transform.std)[:, None, None]
    source_crop = to_pil_image((input_tensor * std + mean).clamp(0, 1))
    model = squeezenet1_1(weights=weights).eval()

    sheet = Image.new('RGB', (4 * PANEL + 3 * GAP, 3 * PANEL + 2 * GAP), (230, 238, 234))
    stages = []
    activation = input_tensor.unsqueeze(0)
    with torch.inference_mode():
        for layer, block in enumerate(model.features):
            activation = block(activation)
            if layer not in STAGES:
                continue
            channels, height, width = activation.shape[1:]
            features = activation[0].numpy()
            order = np.argsort(-features.var(axis=(1, 2)), kind='stable')[:4].tolist()
            for column, channel in enumerate(order):
                sheet.paste(activation_image(features[channel]), (column * (PANEL + GAP), len(stages) * (PANEL + GAP)))
            stages.append({'layer': layer, 'shape': [height, width, channels], 'channels': order})

    assert [stage['shape'] for stage in stages] == [[111, 111, 64], [27, 27, 256], [13, 13, 512]]
    OUT.mkdir(exist_ok=True)
    metadata = {
        'source': str(SOURCE.relative_to(ROOT.parent)).replace('\\', '/'),
        'inputSha256': hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
        'model': 'SqueezeNet1.1',
        'weights': weights.name,
        'weightsUrl': weights.url,
        'torch': str(torch.__version__),
        'torchvision': torchvision.__version__,
        'preprocessing': {'resizeShortSide': 256, 'centerCrop': 224, 'mean': transform.mean, 'std': transform.std},
        'display': 'Four highest-spatial-variance channels per stage. Each channel uses its own 2nd–99th percentile display range.',
        'stages': stages,
    }
    record = json.dumps(metadata, indent=2, ensure_ascii=False) + '\n'
    with torch.inference_mode():
        trace = forward_trace(model, weights, activation, input_tensor, record)
    save_if_changed(source_crop, OUT / 'apple-feature-input.png')
    save_if_changed(sheet, OUT / 'apple-feature-maps.png')
    (OUT / 'apple-feature-maps.json').write_text(record, encoding='utf-8', newline='\n')
    payload = json.dumps(trace, separators=(',', ':'), allow_nan=False)
    (OUT / 'apple-forward.json').write_text(payload + '\n', encoding='utf-8', newline='\n')
    print('P35 forward max absolute error:', trace['maxAbsError'])
    for item in trace['examples']:
        print(item['index'], item['label'], trace['scores'][item['index']])
    print('P35 feature maps:', stages)


if __name__ == '__main__':
    main()
