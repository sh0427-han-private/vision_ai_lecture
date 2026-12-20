# Slidev 장별 참고자료와 그림 출처

- P01의 귀가 접힌 강아지와 뾰족한 귀의 고양이는 직접 그린 SVG입니다. P20은 기존 사과의 두 위치를 확대한 그림이며, 점수는 P36과 같은 `lesson/dense-example.js`의 가상 계산입니다. 실제 검출 결과가 아닙니다.
- P28–30은 `lesson/calculations.js`의 가상 입력과 커널을 공유합니다. P37은 기존 두 원본과 밝기 변환을 비교합니다. P49의 작은 칸은 `lesson/inspection-monitor.js`의 가상 검증 집계이며 실제 공간 위치를 뜻하지 않습니다. P55는 기존 웨이퍼 SVG를 재사용합니다.

- P10은 저장소의 사과 사진에서 (589, 224)를 중심으로 205×143픽셀을 잘랐습니다. [밝기와 잡음 변환](lesson/brown.js)은 RGB를 0.48배로 줄이거나 픽셀별로 −48~48의 같은 정수를 세 채널에 더해 0~255로 제한합니다. 노란 원의 숫자는 해당 화면의 픽셀 값입니다. 센서 실측치는 아닙니다.
- P11의 [같은 사과 비교](components/AppleIdentity.vue)는 P10과 같은 로컬 사진 전체에서 RGB를 0.48배로 줄이거나 청회색 가림판을 겹친 모의 장면입니다. 막대는 세 장 모두 같은 좌표 (589, 224)에서 읽은 채널별 값이며 공통 범위는 0~255입니다. 세 번째 값은 가림판의 색입니다. 분류 모델을 실행하거나 인식률을 측정한 그림이 아닙니다.
- P14의 [출력 예시](components/TaskExamples.vue)는 분류 점수 0.2와 0.8, 검출 점수 0.9, 분할 기준 0.5를 가정했습니다. 박스는 원본 사진 좌표이며 마스크는 손으로 그린 예시입니다. P20의 오분류는 별도 가상 모델의 점수입니다.
- P31의 [채널 계산](lesson/channel-demo.js)은 가상 RGB 배열에서 가운데 칸의 채널별 응답을 더합니다. P47의 [학습·검증 곡선](lesson/training-terms.js)은 같은 축에 그린 가상 예시로, 오른쪽 최저점은 검증 손실 배열에서 구합니다.

슬라이드별 참고 원문과 그림 출처입니다. 각 원문은 해당 개념과 계산을 확인하는 데 사용했습니다.

- P08의 설비와 액적, P46의 금속 부품과 고리, P56–59의 보충 신발·가림은 직접 그린 교육용 장면입니다. 모델 실행, 실제 제품 결과 또는 성능을 기록한 자료가 아닙니다. 신발의 거리와 가림의 정답은 그림과 함께 만든 수치입니다.
- P08은 [모의 60 FPS 원본과 공간 해상도 계산](lesson/fps-sampling.js)을 [설비 SVG](components/EquipmentFrame.vue)로 그린 예입니다. 15/60 FPS 시간축은 같은 원본을 골라 짜며, 가상의 액적과 흠집을 실제 공정 촬영이나 판정 데이터로 읽지 않습니다.
- P01의 강아지 앨범과 P14의 앨범·청소기·화상 회의 장면은 직접 그린 SVG 예시입니다. 기기 화면의 캡처나 실제 모델 결과가 아닙니다. P02의 개념 영역도는 비율을 뜻하지 않습니다. P31의 RGB 배열과 출력은 [합성 입력과 계산 코드](lesson/channel-demo.js)로부터 그립니다.
- P39의 사과 썸네일은 기존 반점 사진, 정상 사과 합성 이미지, `docs/assets/intro_photos/apple.webp`, `docs/assets/generated/capture_conditions.jpg`의 첫 장면입니다. 사과 ID·정답·프레임은 분할 설명용이며 실제 관측치가 아닙니다.
- P02·P04: [Central Park in Autumn](https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg), Paul Harrison / Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Commons의 1,280×853 미리보기를 같은 크기의 RGB PNG로 변환한 사진입니다. 보관용 원본 해상도가 아닙니다. 제공받은 시연 자료의 PNG를 바이트 그대로 사용합니다(SHA-256: 8473b68d435a26e2b640a107fcf9b9428c39b15ec4524f051c305f05dca54975). P02의 노란 틀과 P04의 확대 영역은 원본의 (852, 537)에서 시작하는 동일한 160×160 영역입니다. 초점 위치는 수업용으로 표시했습니다. P04 마지막 화면의 5×5 숫자는 직전 장면에서 분리한 R 채널의 값입니다. 채널 분리·부분 확대·숫자 표시는 교육용 변형이며 사진 및 변형에 같은 라이선스를 적용합니다.
- 사과 사진 두 장은 본 저장소의 교육용 생성 자산입니다. P03의 타원과 P14/P40의 박스 및 마스크는 직접 그린 설명용 주석입니다. [기존 이미지 기록](../assets/SOURCES.md)
- P35는 저장소의 사과 사진을 실제 ImageNet 사전학습 SqueezeNet1.1에서 추론했습니다. 가중치 URL, 원본 해시, 전처리 및 출력 층·채널은 [계산 기록](figures/apple-feature-maps.json)에 기록했습니다. [재현 스크립트](scripts/render_feature_maps.py)는 같은 입력에서 [특징 맵과 최종 분류 점수](figures/apple-forward.json)를 함께 검증합니다.
- P35 따라 보기: [torchvision 0.24.1의 SqueezeNet1.1](https://github.com/pytorch/vision/blob/v0.24.1/torchvision/models/squeezenet.py#L53-L95)과 공식 `IMAGENET1K_V1` 클래스 이름을 사용합니다. 중간 특징 맵은 채널마다 2–99 백분위로 밝기를 조정합니다. 분류부의 후보 지도 세 장은 세 지도 전체의 최댓값을 기준으로 같은 밝기 척도를 쓰며, 위치별 반응은 물체의 경계나 판정 이유를 의미하지 않습니다. 지도 평균은 색으로 변환하기 전의 값으로 구합니다. 표시 점수는 반올림한 모델 출력이며 확률이나 검사 성능이 아닙니다.
- P20은 가상의 소형 구조, P28~34는 직접 검산하는 작은 행렬, P41~42는 1변수 회귀, P48~51은 웨이퍼의 가상 검사 영역 100곳입니다. P48·P52~54에서 사용하는 웨이퍼 및 픽셀 도식은 교육용으로 직접 그렸고, 실제 설비 이미지나 측정값이 아닙니다. 각 숫자를 만든 전제는 [강의 운영안](../TWO_HOUR_LECTURE_PLAN.md)과 [계산 코드](lesson/calculations.js)에서 확인할 수 있습니다.
- P36·P43·P44는 기존 HTML 강의와 [같은 사과 CNN 도식](../docs/assets/lesson/cnn_apple_architecture.svg)을 사용합니다.
- 로컬 글꼴은 [디자인 템플릿의 Pretendard Variable과 STIX Two Math 배포본](https://github.com/sh0427-han/design-template-library/tree/main/templates/html/assets/fonts)을 사용합니다. OFL 라이선스는 `public/redesign-fonts/`에 있습니다.

| 번호 | Concept | 제목 | 참고한 원문 |
| --- | --- | --- | --- |
| P01 | `start` | 사진 앱은 어떻게 강아지를 찾을까요? | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) · [University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위](https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf) |
| P02 | `ai-ml-dl-cv` | AI 기술로 사진의 문제를 풉니다 | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) · [MIT 6.S191, Lecture 3 Deep Computer Vision](https://introtodeeplearning.com/#schedule) |
| P03 | `vision-value` | 많은 사진에서 확인할 대상을 좁힙니다 | [University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위](https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf) · [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P04 | `photo-numbers` | 사진을 한 칸씩 읽으면 숫자 배열입니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P05 | `gray` | 픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P06 | `rgb` | 한 픽셀에서 빨강·초록·파랑을 읽습니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P07 | `hwc` | RGB 사진을 채널별로 펼쳐 봅니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) · [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) |
| P08 | `video-frames` | 프레임을 시간순으로 쌓으면 영상이 됩니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P09 | `resolution` | 해상도를 낮추면 반점을 알아볼 수 있을까요? | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P10 | `lighting` | 같은 반점도 조명에 따라 다르게 기록됩니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) · [Geirhos 외, Shortcut learning in deep neural networks](https://www.nature.com/articles/s42256-020-00257-z) |
| P11 | `transform` | 사진을 변형하면 남는 정보가 달라집니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) |
| P12 | `diversity` | 겉모습이 달라도 같은 정답을 붙일 수 있습니다 | [Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리](https://link.springer.com/book/10.1007/978-3-030-34372-9) · [University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위](https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf) |
| P13 | `relevant-change` | 작은 차이가 검사 결과를 바꿀 수 있습니다 | [Geirhos 외, Shortcut learning in deep neural networks](https://www.nature.com/articles/s42256-020-00257-z) |
| P14 | `task` | 검사 질문이 달라지면 정답 형식도 달라집니다 | [University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위](https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf) · [Lin 외, Microsoft COCO, 4절 객체 주석](https://arxiv.org/abs/1405.0312) |
| P15 | `rules` | 판단 규칙은 사람이 조건을 적습니다 | 현행 강의의 설명과 교육용 예시 |
| P16 | `rules-image` | 갈색을 찾는 규칙은 어두워져도 통할까요? | [MIT 6.S191, Lecture 3 Deep Computer Vision](https://introtodeeplearning.com/#schedule) |
| P17 | `model-choice` | 가장 단순한 검사 방법부터 비교합니다 | [MIT 15.773, Lecture 4 합성곱과 전이학습](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/) · [PyTorch, ConvNet as fixed feature extractor](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) |
| P18 | `task-model-data` | 이 검사에 필요한 정답을 골라봅니다 | [University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위](https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf) · [Lin 외, Microsoft COCO, 4절 객체 주석](https://arxiv.org/abs/1405.0312) |
| P19 | `cnn-why` | 작은 무늬가 어디에 있어도 찾아야 합니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) |
| P20 | `cnn-overview` | 합성곱 신경망은 특징을 모아 예측합니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [MIT 15.773, Lecture 4 합성곱과 전이학습](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/) |
| P21 | `perceptron` | 입력에 가중치를 곱해 판단 점수를 만듭니다 | [위키독스 07-01 퍼셉트론, AND와 XOR](https://wikidocs.net/24958) |
| P22 | `and-rule` | AND의 정답은 두 입력이 모두 1일 때입니다 | [위키독스 07-01 퍼셉트론, AND와 XOR](https://wikidocs.net/24958) |
| P23 | `and-gate` | 직선을 움직여 AND의 정답을 맞춰봅니다 | [위키독스 07-01 퍼셉트론, AND와 XOR](https://wikidocs.net/24958) |
| P24 | `xor-rule` | XOR의 정답은 두 입력이 다를 때입니다 | [위키독스 07-01 퍼셉트론, AND와 XOR](https://wikidocs.net/24958) |
| P25 | `nonlinear` | 직선 관계만 이어도 결과는 직선 관계입니다 | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) · [위키독스 07-01 퍼셉트론, AND와 XOR](https://wikidocs.net/24958) |
| P26 | `relu` | ReLU는 음수를 0으로 바꿉니다 | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) · [위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드](https://wikidocs.net/64066) |
| P27 | `xor-gate` | XOR에 선형과 비선형 경계를 적용해봅니다 | [위키독스 07-01 퍼셉트론, AND와 XOR](https://wikidocs.net/24958) · [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) |
| P28 | `kernel` | 합성곱은 주변을 함께 봅니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [MIT 15.773, Lecture 4 합성곱과 전이학습](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/) · [Wang 외, CNN Explainer, II 및 IV절](https://arxiv.org/abs/2004.15004) · [위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드](https://wikidocs.net/64066) |
| P29 | `feature-map` | 아홉 번 곱해 출력 한 칸을 만듭니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [Wang 외, CNN Explainer, II 및 IV절](https://arxiv.org/abs/2004.15004) |
| P30 | `sharing` | 픽셀 하나를 바꾸면 어느 출력이 달라질까요? | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [Wang 외, CNN Explainer, II 및 IV절](https://arxiv.org/abs/2004.15004) |
| P31 | `channels` | 채널을 함께 계산해 새로운 특징을 만듭니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드](https://wikidocs.net/64066) |
| P32 | `stride` | 이동 간격을 넓히면 건너뛰는 위치가 생깁니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드](https://wikidocs.net/64066) |
| P33 | `padding` | 가장자리에 값을 채우면 계산 위치가 늘어납니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드](https://wikidocs.net/64066) |
| P34 | `pool` | 최대 풀링은 영역에서 가장 큰 값을 남깁니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드](https://wikidocs.net/64066) |
| P35 | `actual-map` | 학습된 모델에서 특징 맵을 실제로 꺼내 봅니다 | [torchvision SqueezeNet1_1 weights 및 전처리](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.squeezenet1_1.html) · [Wang 외, CNN Explainer, II 및 IV절](https://arxiv.org/abs/2004.15004) |
| P36 | `backbone` | 특징을 뽑는 부분과 답을 내는 부분을 나눕니다 | [Stanford CS231n, Conv Layer 및 Pooling Layer](https://cs231n.github.io/convolutional-networks/) · [MIT 15.773, Lecture 4 합성곱과 전이학습](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/) |
| P37 | `dataset` | 운영 중 만날 조건을 사진에 담습니다 | [Lin 외, Microsoft COCO, 4절 객체 주석](https://arxiv.org/abs/1405.0312) · [Geirhos 외, Shortcut learning in deep neural networks](https://www.nature.com/articles/s42256-020-00257-z) |
| P38 | `split` | 학습·검증·테스트는 서로 다른 일을 합니다 | [scikit-learn, Cross-validation iterators for grouped data](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data) · [scikit-learn, Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) |
| P39 | `leakage` | 같은 사과의 사진을 한 집합에 모읍니다 | [scikit-learn, Cross-validation iterators for grouped data](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data) |
| P40 | `augment` | 사진을 자르거나 확대하면 정답 위치도 옮깁니다 | [MIT 6.S191, Lecture 3 Deep Computer Vision](https://introtodeeplearning.com/#schedule) · [scikit-learn, Cross-validation iterators for grouped data](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data) |
| P41 | `learn` | 학습을 한 단계씩 실행해 손실을 비교합니다 | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) · [Stanford CS231n, Loss 및 Gradient descent](https://cs231n.github.io/optimization-1/) |
| P42 | `loss` | 틀린 정도를 숫자로 나타낸 것이 손실입니다 | [Stanford CS231n, Loss 및 Gradient descent](https://cs231n.github.io/optimization-1/) · [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) |
| P43 | `cnn-training` | CNN도 예측과 정답의 차이에서 배웁니다 | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) · [위키독스 07-05 역전파 이해하기](https://wikidocs.net/37406) |
| P44 | `infer` | 학습이 끝나면 새 사진에는 예측만 합니다 | [MIT 6.S191, Lecture 1 Intro to Deep Learning](https://introtodeeplearning.com/#schedule) |
| P45 | `transfer` | 이미 배운 특징을 새 사과 문제에 씁니다 | [MIT 15.773, Lecture 4 합성곱과 전이학습](https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/) · [PyTorch, ConvNet as fixed feature extractor](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) |
| P46 | `cnn-learning-paths` | 정답 유무에 따라 특징을 쓰는 방식이 달라집니다 | [PyTorch, ConvNet as fixed feature extractor](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) · [CS231n Lecture 2 PDF p.47](https://cs231n.stanford.edu/slides/2026/lecture_2.pdf#page=47) · [강의 노트](https://cs231n.github.io/classification/). 원본 그림을 복사하지 않고 16×16 고리의 조명 변화·한 칸 이동·파손을 직접 구성했다. 각 L2 거리는 720이며 앞선 한 위치의 밝기 차이와 다른 예다. |
| P47 | `overfit` | 익숙한 배경 밖에서도 결함을 찾을까요? | [Geirhos 외, Shortcut learning in deep neural networks](https://www.nature.com/articles/s42256-020-00257-z) |
| P48 | `threshold` | 불량 알림 기준을 바꾸면 어떤 오류가 늘까요? | [scikit-learn, Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) |
| P49 | `confusion` | 정답과 예측을 네 칸으로 셉니다 | [scikit-learn, Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) |
| P50 | `imbalance` | 모두 정상이라고 해도 정확도는 80%입니다 | [scikit-learn, Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) |
| P51 | `metrics` | 알림을 얼마나 믿고, 불량을 얼마나 찾았나요? | [scikit-learn, Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) |
| P52 | `iou` | 박스 위치가 얼마나 겹치는지 계산합니다 | [Lin 외, Microsoft COCO, 4절 객체 주석](https://arxiv.org/abs/1405.0312) · [COCO API, computeIoU](https://github.com/cocodataset/cocoapi/blob/master/PythonAPI/pycocotools/cocoeval.py) |
| P53 | `workflow` | 사진 입력에서 놓친 불량까지 연결합니다 | [MIT 6.S191, Lecture 3 Deep Computer Vision](https://introtodeeplearning.com/#schedule) |
| P54 | `project-iterate` | 실패 사진을 보고 다음 검사를 설계합니다 | [Geirhos 외, Shortcut learning in deep neural networks](https://www.nature.com/articles/s42256-020-00257-z) · [scikit-learn, Cross-validation iterators for grouped data](https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data) · [scikit-learn, Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) |
| P55 | `project-check` | 처음 보는 웨이퍼를 검사하는 과정을 설명합니다 | 현행 강의의 설명과 교육용 예시 |

### P13 / P47 · 같은 사과의 변화와 배경 단서 실습
- 기존 투명 PNG `docs/assets/generated/apple_studio_preview.png`를 공통 사과로 재사용. 새 `slidev/components/AppleSurface.vue`는 SVG에서 픽셀 공간 좌표 (184,108,84,84)를 점선 박스와 확대 화면에 공통 적용합니다. 껍질이 벗겨진 찍힘과 빛 반사는 SVG 국소 합성으로 그렸습니다. 두 예 모두 실제 촬영·학습·검사 결과가 아닙니다.
- P13 개념 참고: Stanford CS231n, Image Classification, 조명 변화와 클래스 내 변화: https://cs231n.github.io/classification/#image-classification
- P47 개념 참고: Geirhos 외, Shortcut Learning in Deep Neural Networks: https://arxiv.org/abs/2004.07780 . 학습/새 사진의 사과와 손상 레이어는 그대로 두고 배경만 바꾸며, 가상의 '파랑=정상 / 초록=불량' 규칙으로 설명합니다.

### P34 · 사과 CNN 3D 실습

- [Amanda Mills / CDC, Public Health Image Library #13652](https://wwwn.cdc.gov/phil/Details.aspx?pid=13652): CDC에서 무료로 배포하는 공개 도메인 사진. 정사각형 자르기 및 32×32 축소.
- v15 단독본에서 두 PNG와 수치 자료의 바이트를 보존했습니다. 학습한 모델이 아니라 직접 정한 가중치의 교육용 계산입니다.
- 개념 참고: [Stanford CS231n](https://cs231n.github.io/convolutional-networks/), [CNN Explainer](https://poloclub.github.io/cnn-explainer/), [3D CNN Visualization](https://adamharley.com/nn_vis/cnn/3d.html). 시각화 코드는 자체 제작입니다.
