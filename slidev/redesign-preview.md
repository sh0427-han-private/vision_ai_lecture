---
theme: default
title: Vision AI 기초 · 합성곱
layout: lecture
routerMode: hash
aspectRatio: 16/9
canvasWidth: 1440
duration: 8min
colorSchema: light
favicon: /favicon.svg
presenter: false
drawings:
  enabled: false
record: false
browserExporter: false
editor: false
monaco: false
fonts:
  provider: none
htmlAttrs:
  lang: ko
defaults:
  layout: lecture
---

<ConvolutionSample stage="concept" title="합성곱은 주변을 함께 봅니다" />

<!--
2분. 사진의 한 점만 알 때와 그 주변도 알 때 무엇이 다른지 묻습니다. 입력 창을 먼저 가리키고, 커널의 각 가중치가 창 안의 같은 위치와 만나 출력 한 칸이 된다는 순서로 설명합니다. 마지막에 창을 오른쪽으로 옮겨도 커널은 그대로임을 짚습니다.

참고: Stanford CS231n, Convolutional Networks. https://cs231n.github.io/convolutional-networks/
-->

---
title: 아홉 번 곱해 출력 한 칸을 만듭니다
---

<ConvolutionSample stage="worked" title="아홉 번 곱해 출력 한 칸을 만듭니다" />

<!--
3분. 첫 행의 1×1, 2×0, 3×(−1)을 차례로 짚습니다. 학생이 첫 행의 합 −2를 말하게 하고, 같은 방식으로 세 행을 더하면 −6임을 확인합니다. 이 값은 학습된 모델의 예측값이 아니라 작은 교육용 행렬의 필터 반응입니다. 딥러닝에서 합성곱이라 부르는 방식에 맞춰 이 예에서는 커널을 뒤집지 않습니다.
-->

---
title: 픽셀 하나를 바꾸면 어느 출력이 달라질까요?
---

<ConvolutionSample stage="practice" title="픽셀 하나를 바꾸면 어느 출력이 달라질까요?" />

<!--
3분. 첫 행 둘째 픽셀을 2에서 7로 바꾸기 전에 어느 출력이 달라질지 예측하게 합니다. 첫째 출력은 그대로 −6이고, 둘째 출력은 12에서 17로 바뀝니다. 특징 맵의 두 칸을 번갈아 눌러 같은 입력 픽셀이 한 창에서는 가중치 0, 다른 창에서는 가중치 1을 만나는 것을 확인합니다.
-->
