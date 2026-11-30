---
layout: lecture
lectureNumber: P19
concept: cnn-why
title: "작은 무늬가 어디에 있어도 찾아야 합니다"
---

<LectureSlide number="P19" concept="cnn-why" title="작은 무늬가 어디에 있어도 찾아야 합니다" lead="사과 표면의 반점은 한 곳에만 생기지 않습니다. 여러 위치를 같은 방식으로 살펴보면 공통 모양을 찾을 수 있습니다." foot="합성곱 신경망은 여러 위치에서 같은 커널을 사용합니다.">
<AppleComparisons :cases="[[&quot;왼쪽으로 이동&quot;,&quot;같은 사진의 위치를 이동한 실습용 예시&quot;,{}],[&quot;기준 위치&quot;,&quot;같은 표면 패턴&quot;,{}],[&quot;오른쪽으로 이동&quot;,&quot;동일한 필터를 다시 사용&quot;,{}]]" frame />
<p class="featured-stat">작은 영역을 계산 → 창을 이동 → 같은 계산을 반복</p>
</LectureSlide>

<!--
픽셀마다 새 규칙을 만드는 대신 국소 연결과 가중치 공유가 왜 유용한지 설명합니다. 필터가 반점을 항상 검출한다는 실험은 아닙니다.

참고
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
-->

---
layout: lecture
lectureNumber: P20
concept: cnn-overview
title: "합성곱 신경망은 특징을 모아 예측합니다"
---

<LectureSlide number="P20" concept="cnn-overview" title="합성곱 신경망은 특징을 모아 예측합니다" lead="사진에서 특징을 뽑는 단계와 그 특징으로 답을 내는 단계를 그림에서 따라가 보세요." foot="합성곱 신경망(Convolutional Neural Network, CNN)은 사진의 주변 픽셀을 함께 계산합니다.">
<NetworkDiagram />
</LectureSlide>

<!--
P28은 Conv A 같은 층 안의 한 위치를 확대합니다. P35는 별도 모델 SqueezeNet의 실제 특징을 봅니다. GAP은 채널별 공간 평균입니다.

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

<LectureSlide number="P21" concept="perceptron" title="입력에 가중치를 곱해 판단 점수를 만듭니다" lead="퍼셉트론(Perceptron)은 입력의 가중합에 편향을 더해 점수를 만든 뒤 기준을 적용합니다." foot="여러 입력이 있을 때는 입력마다 곱할 가중치가 있습니다.">
<ConceptCards :items="[[&quot;입력 둘&quot;,&quot;두 값을 작은 숫자로 둡니다.&quot;,&quot;x₁, x₂&quot;],[&quot;가중합&quot;,&quot;공유한 W로 입력을 곱한 뒤 b를 더합니다.&quot;,&quot;z = W(x₁+x₂)+b&quot;],[&quot;판정&quot;,&quot;z가 0 이상이면 1, 작으면 0&quot;,&quot;0 또는 1&quot;]]" flow />
</LectureSlide>

<!--
작은 가중합의 의미를 P20의 신경망과 연결합니다. 다음 결정 경계에서 다루는 Step 판정은 합성곱 뒤의 ReLU와 구별합니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P22
concept: and-rule
title: "AND의 정답은 두 입력이 모두 1일 때입니다"
---

<LectureSlide number="P22" concept="and-rule" title="AND의 정답은 두 입력이 모두 1일 때입니다" lead="네 입력 조합을 표에서 찾고 좌표 그림과 대조하세요." foot="AND의 두 부류는 직선 하나로 나눌 수 있습니다.">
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
---

<LectureSlide number="P23" concept="and-gate" title="직선을 움직여 AND의 정답을 맞춰봅니다" lead="가중치와 편향을 바꿔 네 점의 예측을 비교하세요. 어느 설정에서 정답과 모두 일치할까요?" foot="여기서는 결정 경계를 탐색합니다. 가중치가 자동으로 학습되는 실습은 뒤에서 다룹니다.">
<LogicGate kind="and" interactive />
</LectureSlide>

<!--
기본 W=1, b=−1.2에서 정답 네 개를 확인합니다. W는 기울기, b는 x₂ 절편 위치에 영향을 줍니다. 값 조작은 학습을 실행하는 과정이 아닙니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P24
concept: xor-rule
title: "XOR의 정답은 두 입력이 다를 때입니다"
---

<LectureSlide number="P24" concept="xor-rule" title="XOR의 정답은 두 입력이 다를 때입니다" lead="네 점의 정답을 좌표에 놓으면 서로 같은 부류의 점이 대각선에 있습니다." foot="XOR은 직선 하나로 네 점의 정답을 모두 나눌 수 없습니다.">
<LogicGate kind="xor" />
</LectureSlide>

<!--
(0,1)과 (1,0)이 1임을 확인합니다. 선을 움직인다는 가정에서 항상 한 점 이상이 잘못 분류됨을 관찰합니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
-->

---
layout: lecture
lectureNumber: P25
concept: nonlinear
title: "직선 관계만 이어도 결과는 직선 관계입니다"
---

<LectureSlide number="P25" concept="nonlinear" title="직선 관계만 이어도 결과는 직선 관계입니다" lead="입력에서 가중합과 편향을 여러 번 적용해도 하나의 가중합과 편향으로 합칠 수 있습니다." foot="선형층 사이에 비선형 연산을 넣으면 표현할 수 있는 관계가 달라집니다.">
<ConceptCards :items="[[&quot;첫 층&quot;,&quot;입력을 한 번 변환&quot;,&quot;u = 2x + 1&quot;],[&quot;둘째 층&quot;,&quot;첫 층 출력을 다시 변환&quot;,&quot;v = 3u + 2&quot;],[&quot;한 번에 계산&quot;,&quot;두 식을 이어 하나의 식으로 표현&quot;,&quot;v = 6x + 5&quot;]]" flow />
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
---

<LectureSlide number="P26" concept="relu" title="ReLU는 음수를 0으로 바꿉니다" lead="정류 선형 함수(Rectified Linear Unit, ReLU)에 음수, 0, 양수를 넣었을 때 나오는 값을 비교합니다." foot="0에서 기울기가 바뀌기 때문에 전체를 한 직선으로 나타낼 수 없습니다.">
<ConceptCards :items="[[&quot;음수&quot;,&quot;0으로 바뀝니다.&quot;,&quot;−3 → 0&quot;],[&quot;0&quot;,&quot;그대로입니다.&quot;,&quot;0 → 0&quot;],[&quot;양수&quot;,&quot;그대로입니다.&quot;,&quot;2 → 2&quot;]]" />
<p class="featured-stat">ReLU(t) = max(0, t)</p>
</LectureSlide>

<!--
다음 장에서 두 ReLU 출력을 합해 |t|를 만들 수 있음을 보여줍니다. ReLU 한 개만으로 XOR를 푼다는 인상을 주지 않습니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- 위키독스 11-01 합성곱 신경망, 필터와 패딩·스트라이드: https://wikidocs.net/64066
-->

---
layout: lecture
lectureNumber: P27
concept: xor-gate
title: "XOR에 선형과 비선형 경계를 적용해봅니다"
---

<LectureSlide number="P27" concept="xor-gate" title="XOR에 선형과 비선형 경계를 적용해봅니다" lead="먼저 선형 설정에서 틀리는 점을 찾고, 비선형 예시를 켜서 표가 어떻게 바뀌는지 확인하세요." foot="이 실습의 곡절 있는 경계는 비선형 변환의 교육용 예시입니다.">
<LogicGate kind="xor" interactive />
</LectureSlide>

<!--
직선 하나에서 3/4만 맞는 것을 확인하고 ReLU 조합을 누릅니다. 기본 조합에서는 t=x₁+x₂−1에 대해 |t|≤0.5를 만족하는 띠가 정답 두 점을 포함합니다.

참고
- 위키독스 07-01 퍼셉트론, AND와 XOR: https://wikidocs.net/24958
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->
