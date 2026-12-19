---
layout: lecture
lectureNumber: P19
concept: cnn-why
title: "작은 무늬가 어디에 있어도 찾아야 합니다"
---

<LectureSlide number="P19" concept="cnn-why" title="작은 무늬가 어디에 있어도 찾아야 합니다" lead="컨베이어에서 사과 위치가 달라지면 반점도 사진 속 다른 곳에 잡힙니다. 위치마다 새 규칙이 필요할까요?" foot="작은 창을 옮겨도 같은 계산을 씁니다. 위치마다 필터를 따로 배울 때보다 학습할 가중치가 적습니다.">
<LocalWindowStory />
</LectureSlide>

<!--
반점을 감싼 창은 사진과 같은 양만큼 이동하므로 두 창에서 원본의 같은 영역을 보고 있습니다. 창의 크기와 커널의 가중치는 유지됩니다. 실제 필터 결과가 아니라 국소 연결과 가중치 공유를 보여 주는 도식입니다. 창은 함께 움직여도 최종 판정이 반드시 같다는 뜻은 아닙니다. P17처럼 촬영 조건과 규칙이 안정적이면 CNN이 필요하지 않을 수도 있습니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
-->

---
layout: lecture
lectureNumber: P20
concept: cnn-overview
title: "합성곱 신경망은 특징을 모아 예측합니다"
---

<LectureSlide number="P20" concept="cnn-overview" title="합성곱 신경망은 특징을 모아 예측합니다" lead="이 사과에는 반점이 있습니다. 합성곱 신경망(CNN)이 더 높은 점수를 고르면 반점을 제대로 찾은 걸까요?" foot="64×64 가상 검사는 불량을 놓쳤습니다. 다음 장에서는 숫자 두 개로 점수를 만드는 법을 연습합니다.">
<InspectionOverview />
</LectureSlide>

<!--
P36에서 풀어 볼 가상 점수를 먼저 읽습니다. 반점이 있으면 불량이라는 정답과 모델의 예측을 따로 말하게 합니다. 점수가 어디서 나오는지 보려고 잠깐 사진 대신 왼쪽·오른쪽 사과 색을 뜻하는 숫자 두 개만 씁니다. 포장 예는 계산을 떼어 낸 연습입니다. P35는 별도 모델 SqueezeNet의 실제 추론, P36은 이 가상 검사 모델의 상세 구조입니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
-->

---
layout: lecture
lectureNumber: P21
concept: perceptron
title: "입력에 가중치를 곱해 판단 점수를 만듭니다"
---

<LectureSlide number="P21" concept="perceptron" title="입력에 가중치를 곱해 판단 점수를 만듭니다" lead="퍼셉트론은 여러 단서의 점수를 모아 하나의 ‘예/아니오’를 내는 작은 판정기입니다. 지금은 사진 검사가 아닌 포장 연습입니다. 초록은 1, 빨강은 0입니다." foot="가중치는 입력이 커질 때 점수를 어느 쪽으로 얼마나 바꿀지 정합니다. 편향은 입력이 모두 0일 때의 시작 점수입니다.">
<GateExample />
</LectureSlide>

<!--
가중치 w₁과 w₂는 서로 다른 연결에 붙습니다. 예시의 두 값은 우연히 둘 다 1이며, 편향 b는 −1.2입니다. 실습에서는 w₂를 1로 고정하고 w₁과 b만 바꿉니다. 이 단계의 0과 비교하는 판정은 ReLU와 다릅니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P22
concept: and-rule
title: "AND의 정답은 두 입력이 모두 1일 때입니다"
---

<LectureSlide number="P22" concept="and-rule" title="AND의 정답은 두 입력이 모두 1일 때입니다" lead="주문 조건은 ‘초록 사과 두 개’입니다. 초록은 1, 빨강은 0으로 놓으면 어떤 상자를 포장해야 할까요?" foot="가로축은 왼쪽 사과(x₁), 세로축은 오른쪽 사과(x₂)입니다. 점 안의 숫자는 주문 조건에 따른 정답입니다.">
<LogicGate kind="and" />
</LectureSlide>

<!--
각 점에 표시된 값은 모델의 예측이 아닌 AND의 정답입니다. (1,1) 한 점만 선택하게 합니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P23
concept: and-gate
title: "직선을 움직여 AND의 정답을 맞춰봅니다"
clicks: 1
---

<LectureSlide number="P23" concept="and-gate" title="직선을 움직여 AND의 정답을 맞춰봅니다" lead="초록 사과 두 개만 포장하려면 직선이 어디를 지나야 할까요? w₁을 바꾸면 선이 기울고, b를 바꾸면 평행하게 움직입니다." foot="w₂를 1로 고정해 z = w₁x₁ + x₂ + b가 0 이상이면 포장합니다. 직접 경계를 바꿔 보는 실습이며 모델이 학습하는 과정은 아닙니다.">
<LogicGate kind="and" interactive />
</LectureSlide>

<!--
운영안: w₁과 b 중 하나만 바꿔 경계가 달라지는 것을 비교합니다. 여러 값을 순회하지 않습니다.

기본 w₁=1, w₂=1, b=−1.2에서 네 개가 일치합니다. w₁을 1.2로 바꾸면 (1, 0)도 점수 0으로 통과합니다. 다른 조작을 묻는 경우에만 b를 −1로 바꿀 때를 짚습니다. 기본 w₁=1이면 (0, 1)도 통과합니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P24
concept: xor-rule
title: "XOR의 정답은 두 입력이 다를 때입니다"
---

<LectureSlide number="P24" concept="xor-rule" title="XOR의 정답은 두 입력이 다를 때입니다" lead="이번 주문은 ‘빨강 하나, 초록 하나’입니다. 같은 네 상자에서 포장할 두 상자를 찾아보세요." foot="교차점은 두 선분에 모두 속합니다. 따라서 한 직선 양쪽에 포장할 상자와 제외할 상자를 따로 모을 수 없습니다.">
<LogicGate kind="xor" />
</LectureSlide>

<!--
두 대각선은 정답이 같은 점을 이은 보조선이지 판정 경계가 아닙니다. 한쪽에 두 점이 모두 있으면 그 사이의 선분 전체도 같은 쪽에 있어야 합니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P25
concept: nonlinear
title: "직선 관계만 이어도 결과는 직선 관계입니다"
---

<LectureSlide number="P25" concept="nonlinear" title="직선 관계만 이어도 결과는 직선 관계입니다" lead="직선 하나로는 두 색 조합을 가르지 못했습니다. 입력을 하나로 줄여, 계산을 두 번 하면 그래프가 꺾이는지 봅시다." foot="두 층의 계산을 합쳐도 한 직선이라 XOR은 그대로 나뉘지 않습니다. 다음 장에서는 입력에 따라 다르게 작동하는 연산을 봅니다.">
<TransferPlot />
</LectureSlide>

<!--
정확한 용어는 편향을 포함한 아핀 변환입니다. 엄밀한 증명 대신 숫자 대입을 보여줍니다. 직선 경계 설명은 이진 점수의 경우입니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P26
concept: relu
title: "ReLU는 음수를 0으로 바꿉니다"
clicks: 1
---

<NeuralCueBeat v-slot="{ network }">
<LectureSlide number="P26" concept="relu" title="ReLU는 음수를 0으로 바꿉니다" :lead="network ? '작은 신경망은 사과 두 개가 같은 색인지 어떻게 알까요? 빨강은 0, 초록은 1입니다. 각 층의 숫자를 왼쪽부터 따라가 보세요.' : '이번에는 음수만 0으로 바꾸고 양수는 그대로 둡니다. 표에서 −1과 1을 각각 읽고, 그래프가 어디서 꺾이는지 보세요.'" :foot="network ? '여기서는 가중치와 편향을 정해 두었습니다. 딥러닝은 이런 중간 계산을 여러 층으로 쌓고 가중치와 편향을 데이터에서 학습합니다.' : 'ReLU는 0에서 기울기가 바뀝니다. 이렇게 한 직선으로 나타낼 수 없는 관계를 비선형이라고 합니다.'">
<NeuralCue3D v-if="network" />
<TransferPlot v-else relu />
</LectureSlide>
</NeuralCueBeat>

<!--
정류 선형 함수(Rectified Linear Unit, ReLU)의 입력과 출력을 읽습니다. 원한다면 ReLU(−1) + ReLU(1) = 0 + 1 = 1을 확인합니다. 입력의 부호를 뒤집어 두 ReLU에 넣은 뒤 합하면 절댓값이 되고, 다음 장은 이 조합을 사용합니다.

한 번 넘기면 같은 사과 포장 예제의 2→2→1 신경망입니다. 왼쪽과 오른쪽이 모두 빨강이면 x₁=x₂=0입니다. 첫 은닉 유닛의 가중치는 (+1,+1), 편향은 −1이어서 가중합 0에 −1을 더한 뒤 ReLU로 0을 냅니다. 둘째는 (−1,−1), 편향 +1이어서 1을 냅니다. 출력 가중치 (1,1), 편향 0으로 두 값을 더합니다. 둘 다 초록이면 반대로 (1,0), 색이 다르면 (0,0)이 됩니다. 이 출력은 다음 장 점수에 들어가는 |s|(같은 색 단서)이지 확률이나 최종 포장 판정이 아닙니다. 은닉층은 중간 계산을 맡는 층입니다. 딥러닝에서는 이런 중간 계산을 여러 층으로 쌓고, 예시와 달리 가중치와 편향을 데이터에서 학습합니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P27
concept: xor-gate
title: "XOR에 선형과 비선형 경계를 적용해봅니다"
clicks: 1
---

<LectureSlide number="P27" concept="xor-gate" title="XOR에 선형과 비선형 경계를 적용해봅니다" lead="빨강 하나와 초록 하나만 포장합니다. 같은 네 상자에서 직선을 한 번 꺾으면 어느 상자의 판정이 달라질까요?" foot="네 상자의 정답은 그대로입니다. 색칠한 쪽에 들어가면 포장한다는 판정입니다.">
<LogicGate kind="xor" interactive />
</LectureSlide>

<!--
처음의 직선에서 어느 상자를 잘못 포장하는지 먼저 묻습니다. 한 번 넘겨 꺾인 선(ReLU)을 보여 줍니다. 네 점은 그대로이고 빨간 사과 두 개의 판정만 바뀌는 것을 확인합니다. 두 ReLU가 절댓값을 만드는 식은 필요할 때만 짚습니다.

같은 네 입력과 포장 기준 z ≥ 0을 유지합니다. s = x₁ + x₂ − 1, d = x₁ − x₂로 두면 선형 점수는 z = d + 1.5 − 2s, 비선형 점수는 z = d + 1.5 − 2|s|입니다. |s| = ReLU(s) + ReLU(−s)로 계산합니다. s ≥ 0 쪽은 그대로이고 s < 0 쪽의 경계만 (−0.25, 1.25)에서 꺾입니다. 빨간 사과 두 개를 담은 (0, 0)은 점수가 3.5에서 −0.5로 바뀌어 제외됩니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->
