// The three samples share the same 320×320 cutout. Only the overlay inside this ROI varies.
export const roi = [184, 108, 84, 84]

export const surfaceExamples = [
  { surface: 'intact', title: '기준 표면', detail: '붉은색과 점무늬는 원래 모습', defective: false },
  { surface: 'glare', title: '빛 반사', detail: '밝은 부분이 생겨도 껍질은 온전', defective: false },
  { surface: 'damage', title: '껍질 손상', detail: '찍힌 곳에서 껍질이 벗겨짐', defective: true },
]

const training = surfaceExamples.filter(sample => sample.surface !== 'glare').map((sample, i) => ({
  ...sample, background: i ? 'green' : 'blue',
}))
const evaluation = training.map(sample => ({
  ...sample, background: sample.background === 'blue' ? 'green' : 'blue',
}))

export const backdrops = {
  blue: { color: '#cfe0ee', label: '파란 배경' },
  green: { color: '#d2e5cf', label: '초록 배경' },
}

// This deliberately bad hypothetical rule reads only the background, not the apple.
export const shortcutScenes = [
  { key: 'training', title: '학습 사진', detail: '배경과 정답이 항상 짝을 이룹니다.', samples: training },
  { key: 'evaluation', title: '새 사진', detail: '사과는 그대로 두고 배경만 바꿨습니다.', samples: evaluation },
].map(scene => ({
  ...scene,
  samples: scene.samples.map(sample => ({
    ...sample, predictedDefect: sample.background === 'green',
  })),
}))
