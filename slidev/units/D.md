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

<LectureSlide number="P31" concept="channels" title="채널을 함께 계산해 새로운 특징을 만듭니다" lead="필터 하나가 특징 맵 한 장을 만듭니다. RGB에 가중치 27개(3×3×3)를 씁니다. 필터 A는 앞 예시와 뺄셈 순서가 반대입니다.">
<ChannelFilters />
</LectureSlide>

<!--
P28에서는 왼쪽에서 오른쪽을 뺐습니다. A는 오른쪽에서 왼쪽을 빼므로 오른쪽이 밝을수록 양수로 크게 반응합니다. 5×5 합성 RGB 예시에서 세 채널에 같은 가중치 배열을 적용한 뒤 더하지만, 이는 설명용 선택입니다. 이동 간격 1, 패딩 0, 편향 0이므로 출력 한 장은 3×3입니다. 맵의 진한 칸이 반응이 큰 칸입니다. 실제 학습 가중치나 반점 검출 결과는 아닙니다.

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

<LectureSlide number="P32" concept="stride" title="이동 간격을 넓히면 건너뛰는 위치가 생깁니다" lead="같은 3×3 커널을 한 칸씩 옮기면 출력은 3×3, 두 칸씩 옮기면 2×2입니다. 어느 위치를 건너뛰었을까요?">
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

<LectureSlide number="P33" concept="padding" title="가장자리에 값을 채우면 계산 위치가 늘어납니다" lead="가장자리에 0을 한 줄 두르면 출력이 1×1에서 3×3으로 늘어납니다. 채운 0에는 새 사진 정보가 없습니다.">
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
<LectureSlide v-if="scene === -1" number="P34" concept="pool" title="최대 풀링은 영역에서 가장 큰 값을 남깁니다" lead="왼쪽 위 2×2에서 최댓값 6만 출력합니다. 가중치를 곱하지 않으며, 6의 원래 위치는 남지 않습니다.">
<WindowLab mode="pool" />
</LectureSlide>
<CnnAppleWalk v-else :scene="scene" />
</CnnWalkBeat>

<!--
운영안: 대표 2×2 창 하나에서 최댓값과 원래 위치를 비교합니다.

출력 6을 눌러 해당 창을 확인합니다. 정보 요약의 대가로 영역 안의 정확한 위치나 작은 반응이 사라질 수 있습니다.

다음 13장면은 별도의 32×32 사진과 직접 정한 가중치로 과일 종류를 고르는 예시입니다. → 또는 Space로 넘기고 ←로 돌아옵니다. 움직이는 장면은 일시 정지하고 다시 재생하거나 결과를 바로 볼 수 있습니다.
1~3. “초록색이면 무조건 사과일까요?” 배도 초록색일 수 있습니다. 사람이 말한 단서와 필터의 계산은 구분합니다. P04의 공원 사진처럼 RGB 세 장을 펼칩니다. 모델은 색 값을 0~1 범위로 받습니다.
4~6. “작은 창 하나가 지나갔는데 왜 결과는 네 장인가요?” 한 필터가 같은 위치에서 RGB 3×3×3개에 가중치를 곱해 더하고 편향을 더합니다. 필터 네 개가 같은 위치에 각각 한 값을 냅니다. 3번 맵의 음수와 양수를 먼저 예측해 보고, 방금 연습한 최댓값 찾기로 이어갑니다.
7~9. 네 장을 모두 읽는 필터 16개를 씁니다. ReLU는 15번 맵, 풀링은 4번 맵을 대표로 보여 줍니다. 모든 맵에 같은 연산을 합니다. “8×8이 16장이면 값은 몇 개인가요?”
10~12. 3번 맵 8행 6열이 190번째 값이 되는 것을 짚습니다. 첫 두 장에 128개, 앞 일곱 행에 56개, 여섯째 칸까지 더하면 190입니다. 각 값은 세 과일에 서로 다른 가중치로 연결됩니다. 각 합에 편향을 한 번씩 더한 뒤 Softmax로 세 점수를 비율로 바꿉니다. 초록 사과 81.81%는 검사 정확도가 아닙니다.
13. “가운데만 어둡게 하면 가장 높은 과일도 바뀔까요?” 바뀐 6×6 영역이 첫 합성곱에서 사방 한 칸씩 더 영향을 줄 수 있습니다. 이때 보라와 청록은 수정 전후의 차이입니다. 비율은 81.21%로 내려가도 1위는 같습니다. 이 한 번의 결과로 모든 조명 변화에 강하다고 말할 수 없습니다. P35에서는 다른 사진과 학습된 224×224 모델의 출력을 봅니다.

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

<LectureSlide number="P35" concept="actual-map" title="학습된 모델에서 특징 맵을 실제로 꺼내 봅니다" lead="이번에는 학습된 SqueezeNet1.1로 미리 계산한 물체 이름별 점수를 봅니다. 이 점수는 확률이나 사과의 출하 판정이 아닙니다.">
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

<LectureSlide number="P36" concept="backbone" title="특징을 뽑는 부분과 답을 내는 부분을 나눕니다" lead="앞 장의 224×224 물체 분류와 달리, 64×64 가상 검사는 정상 3 &gt; 불량 1로 판정해 반점을 놓쳤습니다.">
<BackboneConclusion />
</LectureSlide>

<!--
3분. 먼저 가상의 검사 모델에서 특징 추출부와 정상·불량 두 점수를 짚습니다(1분). 앞 장 SqueezeNet은 후보별 지도를 평균했지만 이 모델은 채널별 평균 16개를 Dense에 전달합니다. 아래의 숫자는 실측값이 아닌 손계산 예시입니다. 16개 중 14개를 0으로 두어 두 출력에서 항 14개씩을 생략했습니다. 가중치 16개와 편향 1개가 출력마다 별도이므로 총 34개입니다. 두 수 중 어느 쪽이 더 큰지, 그 숫자가 검사 정답이 아니라 모델의 예측인 이유를 묻습니다. “정상과 불량을 알려 주려면 어떤 조명과 조건에서 찍은 사진을 모아야 할까요?”라고 묻습니다. 검사 기준에 따른 정답으로 학습하고, 학습에 쓰지 않은 사과로 성능을 확인한다는 점에서 P37 데이터 예시로 넘어갑니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
-->
