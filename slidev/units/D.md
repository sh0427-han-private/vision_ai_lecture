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

<LectureSlide number="P31" concept="channels" title="채널을 함께 계산해 새로운 특징을 만듭니다" lead="밝기 한 장에서 RGB 세 장으로 바꿔 봅시다. 위아래 두 필터에서 입력과 결과를 각각 따라가 보세요." foot="필터 하나가 만든 특징 맵은 한 장입니다. 한 위치에서는 세 채널에 걸쳐 가중치 27개(3×3×3)를 사용합니다.">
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

<LectureSlide number="P32" concept="stride" title="이동 간격을 넓히면 건너뛰는 위치가 생깁니다" lead="필터는 그대로 두고 창을 옮기는 간격(Stride)만 바꿉니다. 왼쪽 위 창은 그대로인데 전체 출력은 어떻게 될까요?" foot="같은 3×3 커널로 계산해도 출력은 3×3에서 2×2로 줄어듭니다. 중간 위치를 건너뛰었기 때문입니다.">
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

<LectureSlide number="P33" concept="padding" title="가장자리에 값을 채우면 계산 위치가 늘어납니다" lead="이번에는 이동 간격 대신 사진의 가장자리를 바꿉니다. 테두리에 0을 한 줄 두르면 왼쪽 위에서도 창을 놓을 수 있습니다." foot="패딩(Padding) 0→1에서 출력은 1×1→3×3입니다. 바깥을 0으로 채운 것이지 실제 사진 정보가 새로 생긴 것은 아닙니다.">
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
clicks: 13
---

<CnnWalkBeat v-slot="{ scene }">
<LectureSlide v-if="scene < 0" number="P34" concept="pool" title="최대 풀링은 영역에서 가장 큰 값을 남깁니다" lead="왼쪽 위 2×2에서 가장 큰 값 6만 출력에 남깁니다. 다른 칸을 고르면 그 값을 만든 영역도 비교할 수 있습니다." foot="최대 풀링(Max Pooling)에서는 가중치를 곱하지 않습니다. 최댓값만으로는 2×2 안에서 원래 위치를 알 수 없습니다.">
<WindowLab mode="pool" />
</LectureSlide>
<CnnAppleWalk v-else :scene="scene" />
</CnnWalkBeat>

<!--
운영안: 대표 2×2 창 하나에서 최댓값과 원래 위치를 비교합니다.

출력 6을 눌러 해당 창을 확인합니다. 정보 요약의 대가로 영역 안의 정확한 위치나 작은 반응이 사라질 수 있습니다.

다음 장면부터는 별도의 32×32 사과 사진과 고정 가중치 교육용 CNN입니다. 사람의 단서 → 두 번의 Conv·ReLU·Pool → Flatten·FC → Softmax 순서로 넘깁니다. 마지막에는 같은 모델에서 사과 가운데만 어둡게 바꿉니다. 세 결과는 과일 종류이며 출하 판정이 아닙니다. 다음 P35에서는 실제 학습된 224×224 모델로 별도의 사진을 확인합니다.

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
---

<LectureSlide number="P36" concept="backbone" title="특징을 뽑는 부분과 답을 내는 부분을 나눕니다" lead="앞 장의 224×224 모델은 후보별 지도의 평균이 곧 점수였습니다. 앞서 본 64×64 사과 검사로 돌아가 보죠. 평균 16개로 두 점수를 어떻게 만들까요?" foot="정상 3 &gt; 불량 1 → 이 설명용 계산의 예측: 정상. 반점이 있는 불량 사과를 놓쳤습니다.">
<BackboneConclusion />
</LectureSlide>

<!--
3분. 먼저 가상의 검사 모델에서 특징 추출부와 정상·불량 두 점수를 짚습니다(1분). 앞 장 SqueezeNet은 후보별 지도를 평균했지만 이 모델은 채널별 평균 16개를 Dense에 전달합니다. 아래의 숫자는 실측값이 아닌 손계산 예시입니다. 16개 중 14개를 0으로 두어 두 출력에서 항 14개씩을 생략했습니다. 가중치 16개와 편향 1개가 출력마다 별도이므로 총 34개입니다. 두 수 중 어느 쪽이 더 큰지, 그 숫자가 검사 정답이 아니라 모델의 예측인 이유를 묻습니다. “정상과 불량을 알려 주려면 어떤 조명과 조건에서 찍은 사진을 모아야 할까요?”라고 묻습니다. 검사 기준에 따른 정답으로 학습하고, 학습에 쓰지 않은 사과로 성능을 확인한다는 점에서 P37 데이터 예시로 넘어갑니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
-->
