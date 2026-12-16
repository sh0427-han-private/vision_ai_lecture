---
layout: lecture
lectureNumber: P41
concept: learn
title: "학습을 한 단계씩 실행해 손실을 비교합니다"
---

<LectureSlide number="P41" concept="learn" title="학습을 한 단계씩 실행해 손실을 비교합니다" lead="사진 대신 숫자 하나로 연습합니다. 입력은 2, 정답은 4입니다. 학습 한 단계 뒤 예측은 어느 쪽으로 갈까요?" foot="이 예에서 학습이 바꾸는 것은 가중치 W입니다. 입력과 정답은 고정합니다.">
<TrainingLab />
</LectureSlide>

<!--
시연 전 예측 1이 정답 4에 가까워지려면 W가 어느 쪽으로 바뀌어야 할지 묻습니다. 배치는 여러 학습 예를 묶는 단위이고, 에폭은 학습 데이터 한 바퀴입니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- Stanford CS231n, Loss 및 Gradient descent: https://cs231n.github.io/optimization-1/
-->

---
layout: lecture
lectureNumber: P42
concept: loss
title: "틀린 정도를 숫자로 나타낸 것이 손실입니다"
---

<LectureSlide number="P42" concept="loss" title="틀린 정도를 숫자로 나타낸 것이 손실입니다" lead="예측 1과 정답 4의 차이를 제곱한 뒤 다음 학습 단계에서 무엇이 달라지는지 비교합니다." foot="숫자를 맞히는 이 예제는 제곱 손실을 씁니다. 사과를 분류할 때는 그 과제에 맞는 손실을 씁니다.">
<LossSquares />
</LectureSlide>

<!--
초기 기울기는 −12, 학습률은 0.1입니다. 갱신 뒤 예측은 3.4, 손실은 0.36입니다. 실제 사과 분류에는 과제에 맞는 손실을 씁니다.

참고
- Stanford CS231n, Loss 및 Gradient descent: https://cs231n.github.io/optimization-1/
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P43
concept: cnn-training
title: "CNN도 예측과 정답의 차이에서 배웁니다"
---

<LectureSlide number="P43" concept="cnn-training" title="CNN도 예측과 정답의 차이에서 배웁니다" lead="숫자 예제처럼, 사과 사진을 보고 낸 정상·불량 점수를 사람이 붙인 정답과 비교해 가중치를 바꿉니다." foot="이 예에서 가중치가 바뀌는 층은 초록색 세 곳입니다. 사진과 정답은 바뀌지 않습니다.">
<NetworkDiagram mode="training" />
</LectureSlide>

<!--
운영안: P44까지 한 묶음으로 비교합니다. 같은 구조임을 짚고 갱신과 고정의 차이만 설명합니다.

순전파로 사진에서 점수를 낸 다음, 그 점수를 사람이 붙인 정답과 비교해 손실을 계산합니다. 역전파로 가중치마다 어느 방향으로 바꿀지 계산하고 Conv A, Conv B, Dense 2의 가중치를 갱신합니다. 여기서 ReLU·풀링·GAP에는 갱신할 가중치가 없습니다. 이 그림은 실제 학습 결과가 아닙니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- 위키독스 07-05 역전파 이해하기: https://wikidocs.net/37406
-->

---
layout: lecture
lectureNumber: P44
concept: infer
title: "학습이 끝나면 새 사진에는 예측만 합니다"
---

<LectureSlide number="P44" concept="infer" title="학습이 끝나면 새 사진에는 예측만 합니다" lead="새 사과를 검사할 때는 사진만 넣어 점수를 냅니다. 정답을 모르더라도 예측할 수 있습니다." foot="검증은 예측을 정답과 비교해 알림 기준을 고르고, 별도 테스트는 고정한 기준으로 성능을 확인합니다.">
<NetworkDiagram mode="inference" />
</LectureSlide>

<!--
운영안: P43의 구조를 다시 설명하지 않고, 초록 가중치가 고정되었는지만 비교합니다.

P43과 달리 아래에서 가중치로 돌아가는 화살표가 없습니다. 추론은 사진만으로 점수를 내는 단계입니다. 검증에서는 그 점수를 따로 정답과 비교해 모델과 알림 기준을 고르고, 별도 테스트에서는 선택을 바꾸지 않습니다. 이 화면의 모든 층 고정과 다음 화면의 특징 추출부만 고정을 비교합니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P45
concept: transfer
title: "이미 배운 특징을 새 사과 문제에 씁니다"
---

<LectureSlide number="P45" concept="transfer" title="이미 배운 특징을 새 사과 문제에 씁니다" lead="다른 사진에서 배운 경계나 무늬를 재사용하면, 사과 정답으로는 새 분류부부터 학습해 볼 수 있습니다." foot="이 예는 특징 추출부를 고정한 전이학습입니다. 그 특징이 우리 사과에도 쓸 만한지는 검증으로 확인합니다.">
<TransferFeatures />
</LectureSlide>

<!--
사과 라벨이 적을 때 처음부터 모두 학습시키기보다 시도해 볼 수 있는 방법입니다. 이전 이미지와 새 검사 사진의 특징이 다르면 불리할 수 있습니다. 전체 또는 일부를 미세조정하는 방법도 있습니다.

참고
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
- PyTorch, ConvNet as fixed feature extractor: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
-->

---
layout: lecture
lectureNumber: P46
concept: cnn-learning-paths
title: "정답 유무에 따라 특징을 쓰는 방식이 달라집니다"
---

<LectureSlide number="P46" concept="cnn-learning-paths" title="정답 유무에 따라 특징을 쓰는 방식이 달라집니다" lead="정답을 보고 분류하거나, 비슷한 특징을 묶거나, 정상 기준과 얼마나 다른지 볼 수 있습니다." foot="비슷한 모양이나 정상과의 거리만으로 실제 불량 여부를 확정할 수는 없습니다.">
<AnomalyLesson />
</LectureSlide>

<!--
4분 운영
- 0:00–1:00 · 왼쪽은 정답으로 분류 기준을 맞추고, 오른쪽은 특징값 [1, 2, 8, 9]를 두 묶음으로 나눕니다. 정상 8과 불량 9가 왜 같은 묶음인지 묻습니다.
- 1:00–2:30 · ‘정상 기준과 비교하기’를 누르고 정상 기준 밝기 120과 같은 위치의 밝기 차이 |새 값 − 120|을 비교합니다. 정상 124→4, 찍힘 68→52, 정상 반사 174→54입니다. 기준 30 이상에서 후보 두 개를 고르게 합니다.
- 2:30–3:00 · “이 점수에서 찍힘 52가 후보라면 정상 반사 54는?”을 묻습니다. 점수가 기준 이상이면 후보이므로 이 두 예는 어떤 기준값으로도 찍힘만 고를 수 없습니다. 필요하면 53에서 찍힘이 먼저 빠지는 것만 짧게 확인합니다.
- 3:00–4:00 · “특징이나 사진을 어떻게 바꿔 볼까?”를 묻습니다. 조명·각도·노출을 고정해 반사를 줄이거나, 표면 경계·형태까지 보거나, 여러 정상 부품으로 기준을 다시 잡을 수 있습니다. 개선을 가정하지 말고 기준을 만드는 데 쓰지 않은 부품으로 찍힘과 정상 반사를 함께 확인합니다.
- 이 비교는 특징 하나의 절댓값 차이를 보여 주는 교육용 규칙이며, 실제 모델 출력이 아닙니다. 정상이라고 확인한 자료만 골라 쓰는 방법까지 모두 비지도 학습이라고 부르지는 않습니다. 어떤 정답 정보를 사용했는지에 따라 설명합니다.

참고
- PyTorch, ConvNet as fixed feature extractor: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
- 부품 그림과 밝기값은 수업을 위해 만든 예시입니다.
-->

---
layout: lecture
lectureNumber: P47
concept: overfit
title: "익숙한 배경 밖에서도 결함을 찾을까요?"
---

<LectureSlide number="P47" concept="overfit" title="익숙한 배경 밖에서도 결함을 찾을까요?" lead="같은 사과의 반점은 그대로입니다. 학습 때 본 배경이나 밝기에만 기대던 모델이라면 어떻게 될까요?" foot="학습 사진에 지나치게 맞아 새 사과에서 성능이 떨어지는 것이 과적합입니다. 이 그림은 실제 평가 결과가 아닙니다.">
<ConditionComparisons />
<div class="featured-stat">운영 중 조명이나 배경의 분포가 학습 때와 달라지는 현상을 데이터 변화(드리프트)라고 합니다.</div>
</LectureSlide>

<!--
앞 장에서 정상 반사도 밝기 차이를 키웠습니다. 같은 사과에서 왼쪽은 배경만 합성했고, 오른쪽은 P10과 같이 원본을 화면에서 0.48배로 어둡게 표시했습니다. 이 그림은 모델 측정값이 아니고, 조건 변화 자체가 과적합이나 성능 저하를 증명하지도 않습니다. 새 사과에서 익숙한 조건과 새 조건을 나눠 평가하자고 연결합니다.

참고
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
-->
