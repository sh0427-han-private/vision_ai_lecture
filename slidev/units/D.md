---
layout: lecture
lectureNumber: P28
concept: kernel
title: "합성곱은 주변을 함께 봅니다"
---

<ConvolutionSample number="P28" concept="kernel" stage="concept" title="합성곱은 주변을 함께 봅니다" />

<!--
사진의 한 점과 주변을 함께 볼 때의 차이를 묻습니다. 입력 창의 여러 픽셀이 커널 가중치와 만나 출력 한 칸을 만든다는 흐름을 설명합니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
- Wang 외, CNN Explainer, II 및 IV절: https://arxiv.org/abs/2004.15004
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P29
concept: feature-map
title: "아홉 번 곱해 출력 한 칸을 만듭니다"
---

<ConvolutionSample number="P29" concept="feature-map" stage="worked" title="아홉 번 곱해 출력 한 칸을 만듭니다" />

<!--
위치가 같은 입력과 가중치끼리 곱합니다. 왼쪽 위 창에서 세 행의 합 −2, −2, −2를 더해 −6을 확인합니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- Wang 외, CNN Explainer, II 및 IV절: https://arxiv.org/abs/2004.15004
-->

---
layout: lecture
lectureNumber: P30
concept: sharing
title: "픽셀 하나를 바꾸면 어느 출력이 달라질까요?"
---

<ConvolutionSample number="P30" concept="sharing" stage="practice" title="픽셀 하나를 바꾸면 어느 출력이 달라질까요?" />

<!--
첫 행 둘째 입력을 2에서 7로 올리면 첫째 출력은 −6 그대로이고 둘째 출력은 12에서 17로 바뀝니다. 같은 커널이 움직일 때 픽셀이 만나는 가중치를 비교합니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- Wang 외, CNN Explainer, II 및 IV절: https://arxiv.org/abs/2004.15004
-->

---
layout: lecture
lectureNumber: P31
concept: channels
title: "채널을 함께 계산해 새로운 특징을 만듭니다"
---

<LectureSlide number="P31" concept="channels" title="채널을 함께 계산해 새로운 특징을 만듭니다" lead="입력이 RGB라면 각 위치에 세 채널이 있습니다. 출력 특징 한 장을 만들 때는 커널이 입력 채널을 함께 봅니다." foot="서로 다른 커널은 서로 다른 출력 특징 채널을 만듭니다.">
<ConceptCards :items="[[&quot;입력&quot;,&quot;세 채널에서 같은 공간 위치의 창을 읽습니다.&quot;,&quot;H×W×3&quot;],[&quot;필터 두 개&quot;,&quot;각 필터는 R·G·B 방향으로 이어지는 가중치를 갖습니다.&quot;,&quot;3×3×3 × 2&quot;],[&quot;출력&quot;,&quot;필터 하나마다 특징 맵 한 장이 만들어집니다.&quot;,&quot;H′×W′×2&quot;]]" flow />
</LectureSlide>

<!--
RGB 세 채널 자체가 출력 특징 세 장이라는 오해를 피합니다. 편향을 쓴다면 필터마다 하나가 더해집니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P32
concept: stride
title: "이동 간격을 넓히면 건너뛰는 위치가 생깁니다"
---

<LectureSlide number="P32" concept="stride" title="이동 간격을 넓히면 건너뛰는 위치가 생깁니다" lead="이동 간격(Stride)을 1에서 2로 바꾼 뒤 출력 칸 수와 강조된 입력 창을 비교하세요." foot="이동 간격이 달라져도 한 창을 계산하는 커널 크기는 같습니다.">
<WindowLab mode="stride" />
</LectureSlide>

<!--
강사 시연으로 1에서 2로 한 번 전환합니다. 네 값 −6,16,−4,7이 실제로 대응하는 원본 위치를 확인합니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P33
concept: padding
title: "가장자리에 값을 채우면 계산 위치가 늘어납니다"
---

<LectureSlide number="P33" concept="padding" title="가장자리에 값을 채우면 계산 위치가 늘어납니다" lead="패딩(Padding)을 0과 1로 바꾸고 가장자리에서 새로 계산되는 출력 칸을 골라보세요." foot="이 실습은 가장자리 바깥을 0으로 채우는 방식입니다.">
<WindowLab mode="padding" />
</LectureSlide>

<!--
패딩 0일 때 1×1의 45, 패딩 1일 때 3×3과 중앙 45를 비교합니다. 실제 경계 신호를 새로 얻는 것이 아니라 0으로 채운 것입니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P34
concept: pool
title: "최대 풀링은 영역에서 가장 큰 값을 남깁니다"
---

<LectureSlide number="P34" concept="pool" title="최대 풀링은 영역에서 가장 큰 값을 남깁니다" lead="출력 칸을 골라 입력의 어느 2×2 영역에서 최댓값을 고르는지 확인하세요." foot="최대 풀링(Max Pooling)은 합성곱처럼 가중치를 곱해 합하지 않습니다.">
<WindowLab mode="pool" />
</LectureSlide>

<!--
출력 6과 4를 눌러 두 영역을 비교합니다. 정보 요약의 대가로 영역 안의 정확한 위치나 작은 반응이 사라질 수 있습니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P35
concept: actual-map
title: "학습된 모델에서 특징 맵을 실제로 꺼내 봅니다"
---

<LectureSlide number="P35" concept="actual-map" title="학습된 모델에서 특징 맵을 실제로 꺼내 봅니다" lead="같은 사과를 사전학습 모델에 넣고 여러 층에서 선택한 채널의 반응을 비교합니다." foot="SqueezeNet1.1의 실제 활성값을 표시했습니다. 사과 검사 성능을 측정한 결과는 아닙니다.">
<FeatureEvidence />
</LectureSlide>

<!--
강의 저장소의 생성 사과를 실제 ImageNet 사전학습 SqueezeNet1.1에 입력했습니다. P20의 가상 모델을 실측한 결과는 아닙니다. 선택 채널·가중치·전처리와 이미지 해시를 자산 기록에 남겼습니다.

참고
- torchvision SqueezeNet1_1 weights 및 전처리: https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.squeezenet1_1.html
- Wang 외, CNN Explainer, II 및 IV절: https://arxiv.org/abs/2004.15004
-->

---
layout: lecture
lectureNumber: P36
concept: backbone
title: "특징을 뽑는 부분과 답을 내는 부분을 나눕니다"
---

<LectureSlide number="P36" concept="backbone" title="특징을 뽑는 부분과 답을 내는 부분을 나눕니다" lead="CNN 그림에서 특징 추출부(Backbone)와 과제별 출력부(Head)를 찾아 각각의 역할을 설명해 보세요." foot="사진 전체를 판정할지 위치를 찾을지에 따라 출력부가 달라집니다.">
<NetworkDiagram mode="backbone" />
</LectureSlide>

<!--
같은 특징 추출기 위에 과제가 달라지면 다른 헤드가 올 수 있음을 말합니다. 검출과 분할은 다른 과제의 예입니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
-->
