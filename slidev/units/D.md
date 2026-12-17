---
layout: lecture
lectureNumber: P28
concept: kernel
title: "합성곱은 주변을 함께 봅니다"
---

<ConvolutionSample number="P28" concept="kernel" stage="concept" title="합성곱은 주변을 함께 봅니다" />

<!--
포장 예에서 곱하고 더하던 가중합을 이번에는 작은 픽셀 창에 씁니다. 앞에서 본 비선형성은 ReLU의 역할이고, 이 창에서 설명하는 합성곱 계산은 위치별 값을 곱해 더하는 부분입니다. 같은 커널을 옮기면 각 위치에서 특징 맵 한 칸씩 채워집니다. 이 부분은 설명용 단일 채널 예시이며, P31에서 색 채널을 함께 계산합니다.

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
clicks: 2
---

<ConvolutionSample number="P30" concept="sharing" stage="practice" title="픽셀 하나를 바꾸면 어느 출력이 달라질까요?" />

<!--
첫 두 출력 중 무엇이 바뀔지 먼저 묻고 답을 기다립니다. 한 번 넘기면 첫 창의 위치는 그대로이고 첫 행 둘째 픽셀의 밝기가 2에서 7로 바뀝니다. 가중치가 0인 첫 창에서 출력이 −6 그대로인지 확인한 뒤, 다시 넘겨 다음 출력 칸과 둘째 창을 봅니다. 둘째 창에서는 같은 픽셀의 가중치가 1이라 출력이 12에서 17로 바뀝니다. 시간이 남으면 셋째 창에는 그 픽셀이 없다는 점만 짚습니다.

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

<LectureSlide number="P31" concept="channels" title="채널을 함께 계산해 새로운 특징을 만듭니다" lead="필터 하나가 R·G·B 세 채널의 같은 위치를 함께 읽어 특징 맵 한 장을 만듭니다. 필터가 두 개라면 몇 장이 나올까요?" foot="한 위치의 값 27개에 각각 가중치를 곱해 더합니다. 실제 CNN은 같은 필터 안에서도 채널마다 다른 가중치를 배울 수 있습니다.">
<ChannelFilters />
</LectureSlide>

<!--
5×5 합성 RGB 예시에서 세 채널에 같은 가중치 배열을 적용한 뒤 더하지만, 이는 설명용 선택입니다. 이동 간격 1, 패딩 0, 편향 0이므로 출력 한 장은 3×3입니다. 맵의 진한 칸이 반응이 큰 칸입니다. 실제 학습 가중치나 반점 검출 결과는 아닙니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P32
concept: stride
title: "이동 간격을 넓히면 건너뛰는 위치가 생깁니다"
clicks: 1
---

<LectureSlide number="P32" concept="stride" title="이동 간격을 넓히면 건너뛰는 위치가 생깁니다" lead="이동 간격(Stride)을 1에서 2로 바꾼 뒤 출력 칸 수와 강조된 입력 창을 비교하세요." foot="이동 간격이 달라져도 한 창을 계산하는 커널 크기는 같습니다.">
<WindowLab mode="stride" />
</LectureSlide>

<!--
운영안: stride 1과 2에서 대표 위치 하나의 변화를 확인합니다.

강사 시연으로 1에서 2로 한 번 전환합니다. 첫 출력 −6이 대응하는 원본 위치를 확인합니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P33
concept: padding
title: "가장자리에 값을 채우면 계산 위치가 늘어납니다"
clicks: 1
---

<LectureSlide number="P33" concept="padding" title="가장자리에 값을 채우면 계산 위치가 늘어납니다" lead="패딩(Padding)을 0과 1로 바꾸고 가장자리에서 새로 계산되는 출력 칸을 골라보세요." foot="이 실습은 가장자리 바깥을 0으로 채우는 방식입니다.">
<WindowLab mode="padding" />
</LectureSlide>

<!--
운영안: 새로 계산되는 모서리 한 칸만 확인합니다.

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
clicks: 1
---

<LectureSlide number="P34" concept="pool" title="최대 풀링은 영역에서 가장 큰 값을 남깁니다" lead="한 채널의 작은 창에서 최댓값을 골라 공간을 요약합니다. 풀링 전에 어떤 특징 맵이 들어올까요?" foot="풀링에는 학습되는 가중치가 없습니다. 다음 장은 설명용 예가 아니라 별도의 실제 SqueezeNet1.1입니다.">
<P34Pooling />
</LectureSlide>

<!--
운영안: 대표 2×2 창 하나에서 최댓값과 원래 위치를 비교합니다.

출력 6을 눌러 해당 창을 확인합니다. 정보 요약의 대가로 영역 안의 정확한 위치나 작은 반응이 사라질 수 있습니다. 한 번 더 넘겨 작은 CNN에서 첫 층의 4장 다음에 두 번째 층의 16장이 쌓이는 그림을 확인합니다. 특징 맵들은 다음 풀링에서 채널별로 요약합니다. 시간 여유가 있고 전체 구조가 궁금하면 이 장의 ‘CNN 전체 보기’를 씁니다. 다음 장의 SqueezeNet1.1은 ImageNet 사전학습 모델이며 입력도 다릅니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P35
concept: actual-map
title: "학습된 모델에서 특징 맵을 실제로 꺼내 봅니다"
clicks: 4
---

<LectureSlide number="P35" concept="actual-map" title="학습된 모델에서 특징 맵을 실제로 꺼내 봅니다" lead="물체 이름을 맞히는 모델이 출하 판정도 할 수 있을까요? 224×224 사과 사진에서 실제로 어떤 후보가 1위인지 따라가 봅시다." foot="SqueezeNet1.1로 미리 계산한 결과입니다. 분류 점수는 확률이나 사과의 불량 판정이 아닙니다.">
<CnnTrace />
</LectureSlide>

<!--
강의 저장소의 생성 사과를 실제 ImageNet 사전학습 SqueezeNet1.1에 넣어 미리 계산했습니다. P20의 가상 검사 모델과는 별개입니다. 첫 화면은 입력과 RGB 정규화입니다. 한 단계씩 넘겨 특징 맵, 후보별 지도, 한 후보의 169칸 평균을 차례로 봅니다. 평균 화면에서 1위를 예상하게 한 다음 한 번 더 넘겨 최종 순위를 엽니다. 석류가 1위이고 Granny Smith는 3위입니다. 후보 이름을 고르는 점수라 출하 여부는 알 수 없다는 점을 짚습니다. 선택 채널·가중치·전처리와 이미지 해시는 자산 기록에 있습니다.

참고
- torchvision SqueezeNet1_1 weights 및 전처리: https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.squeezenet1_1.html
- Wang 외, CNN Explainer, II 및 IV절: https://arxiv.org/abs/2004.15004
-->

---
layout: lecture
lectureNumber: P36
concept: backbone
title: "특징을 뽑는 부분과 답을 내는 부분을 나눕니다"
clicks: 3
---

<LectureSlide number="P36" concept="backbone" title="특징을 뽑는 부분과 답을 내는 부분을 나눕니다" lead="앞의 224×224 모델은 물체 이름을 골랐습니다. 64×64 검사 모델의 구조를 보고, 다른 과제는 어떤 답을 내는지 비교합니다." foot="출력 이름만 바꿔서는 검사가 되지 않습니다. 어떤 입력으로, 어떤 답을 낼 것인지 과제에 따라 정합니다.">
<VisionTaskModes />
</LectureSlide>

<!--
3분. 먼저 가상의 검사 모델에서 특징 추출부와 정상·불량 두 점수를 짚습니다(1분). 다음으로 동일한 컵·숟가락 장면을 분류, 사진 질문, 사진 편집에 차례로 놓습니다(2분). “컵 옆에 뭐가 있어?”는 문장이, “컵을 파랗게 바꿔줘”는 이미지가 답입니다. “컵” 분류와 달리 뒤의 두 예시는 문장도 입력합니다. 어떤 모델이든 이 세 가지를 다 할 수 있다는 뜻이 아닙니다. 컵 장면과 답은 직접 그린 예입니다. 사과 검사로 돌아와 “정상과 불량을 알려 주려면 어떤 조명과 조건에서 찍은 사진을 모아야 할까요?”라고 묻습니다. 검사 기준에 따른 정답으로 학습하고, 학습에 쓰지 않은 사과로 성능을 확인한다는 점에서 P37 데이터 예시로 넘어갑니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
-->
