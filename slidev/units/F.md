---
layout: lecture
lectureNumber: P41
concept: learn
title: "학습을 한 단계씩 실행해 손실을 비교합니다"
---

<LectureSlide number="P41" concept="learn" title="학습을 한 단계씩 실행해 손실을 비교합니다" lead="학습 버튼을 누르기 전에 다음 예측이 정답 4에 가까워질지 생각해 보세요." foot="가중치는 손실을 줄이는 방향으로 갱신됩니다. 이 숫자는 불량 확률이 아닙니다.">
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

<LectureSlide number="P42" concept="loss" title="틀린 정도를 숫자로 나타낸 것이 손실입니다" lead="예측 1과 정답 4의 차이를 제곱한 뒤 다음 학습 단계에서 무엇이 달라지는지 비교합니다." foot="이 회귀 예제에서는 제곱 오차를 손실로 사용합니다.">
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

<LectureSlide number="P43" concept="cnn-training" title="CNN도 예측과 정답의 차이에서 배웁니다" lead="학습할 때는 사진으로 정상·불량 점수를 낸 뒤, 사람이 붙인 정답과 비교합니다." foot="초록색 세 층의 가중치를 갱신합니다. 이 예에서 ReLU와 풀링은 학습할 가중치가 없습니다.">
<NetworkDiagram mode="training" />
</LectureSlide>

<!--
순전파의 점수와 정답을 손실에 넣습니다. 역전파는 가중치별 기울기를 계산하고, Optimizer는 가중치를 갱신합니다. Conv A, Conv B, Head를 지도처럼 다시 찾습니다.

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

<LectureSlide number="P44" concept="infer" title="학습이 끝나면 새 사진에는 예측만 합니다" lead="추론할 때는 정답 없이 새 사진만 넣습니다. 같은 세 층의 가중치는 어떻게 될까요?" foot="추론은 점수를 내는 과정입니다. 검증에서는 정답을 확인해도 가중치를 바꾸지 않습니다.">
<NetworkDiagram mode="inference" />
</LectureSlide>

<!--
위와 아래 사이에 학습 때 있던 화살표가 사라졌습니다. 먼저 추론으로 점수를 내고, 검증 단계에서 정답과 비교해 모델과 임계값을 고릅니다. 최종 테스트는 별도입니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P45
concept: transfer
title: "이미 배운 특징을 새 사과 문제에 씁니다"
---

<LectureSlide number="P45" concept="transfer" title="이미 배운 특징을 새 사과 문제에 씁니다" lead="사전학습 모델이 뽑은 특징을 사용하고, 사과 정답으로 새 분류기를 맞추는 방법을 살펴봅니다." foot="전이학습에는 일부 층을 다시 학습하는 방식도 있습니다. 효과는 검증으로 확인합니다.">
<TransferFeatures />
</LectureSlide>

<!--
입문 화면에서는 고정 특징 추출기를 보여줍니다. 전체 또는 일부를 미세조정하는 방법도 있다는 점은 필요할 때 노트로 설명합니다.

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

<LectureSlide number="P46" concept="cnn-learning-paths" title="정답 유무에 따라 특징을 쓰는 방식이 달라집니다" lead="정상·불량 표시가 있는 경우와 사진에서 비슷한 특징만 묶는 경우의 결과를 비교합니다." foot="군집은 비슷한 사진 묶음입니다. 묶음이 무엇을 의미하는지는 따로 확인합니다.">
<TransferFeatures branches />
</LectureSlide>

<!--
Torch 튜토리얼은 고정 특징 추출기를 뒷받침합니다. 군집은 자체 교육 예시입니다. 1차원 특징 [1,2,8,9]를 중심 1.5와 8.5에 가까운 두 그룹으로 묶는 예를 사용합니다.

참고
- PyTorch, ConvNet as fixed feature extractor: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
-->

---
layout: lecture
lectureNumber: P47
concept: overfit
title: "익숙한 배경 밖에서도 결함을 찾을까요?"
---

<LectureSlide number="P47" concept="overfit" title="익숙한 배경 밖에서도 결함을 찾을까요?" lead="같은 사과에서 배경과 밝기를 따로 바꿔 봅니다. 어느 조건이 달라지면 검사가 어려워질까요?" foot="배경과 밝기를 바꾼 설명용 그림입니다. 학습 사진에만 지나치게 맞아 새 사과에서 성능이 떨어지면 과적합입니다.">
<ConditionComparisons />
</LectureSlide>

<!--
왼쪽은 같은 사과의 픽셀을 유지하고 배경만 합성한 도식입니다. 오른쪽은 P10의 원본 사진과 밝기 0.48배 예입니다. 모델 측정값은 없습니다. 학습한 사진에만 지나치게 맞춰 새 사과에서 성능이 떨어지는 현상을 과적합이라고 설명합니다.

참고
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
-->
