---
layout: lecture
lectureNumber: P41
concept: learn
title: "학습을 한 단계씩 실행해 손실을 비교합니다"
clicks: 2
---

<LessonSteps :at="2" v-slot="{ step }">
<LectureSlide number="P41" concept="learn" title="학습을 한 단계씩 실행해 손실을 비교합니다" :lead="step === 2 ? '학습 사진을 한 묶음씩 보고 가중치를 바꿉니다. 700장을 100장씩 나누면 몇 번 바꿀까요?' : '학습은 오차를 줄이도록 모델의 값을 바꾸는 과정입니다. 입력 2에 어떤 수를 곱해야 정답 4가 될까요?'">
<TrainingLab v-if="step &lt; 2" />
<TrainingTermsPanel v-else topic="counts" />
</LectureSlide>
</LessonSteps>

<!--
먼저 W 0.5와 입력 2로 예측 1을 냅니다. 정답 4와 비교하면 너무 작으니, 한 번 넘겨 W가 1.7로 커지고 예측이 3.4가 되는 것을 확인합니다. W만 움직이고 입력과 정답은 그대로입니다. 더 반복해 보고 싶을 때만 학습 버튼을 씁니다. 다시 넘기면 P38의 학습 사진 700장으로 돌아옵니다. 손에 쥔 사진 100장이 배치, 가중치를 한 번 갱신하면 스텝, 학습 사진 전부를 한 번 보면 에폭입니다. 매 에폭에 중복·누락 없이 각 사진을 한 번 쓰고 한 배치마다 한 번 갱신하는 예이므로 1에폭은 7스텝, 3에폭은 21스텝입니다. 서로 다른 사진이 2,100장이라는 뜻이 아닙니다. 다음 P42는 다시 입력 2·정답 4인 숫자 예제입니다.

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

<LectureSlide number="P42" concept="loss" title="틀린 정도를 숫자로 나타낸 것이 손실입니다" lead="여기서는 오차를 한 변으로 하는 정사각형의 넓이가 제곱 손실입니다. 사진 분류에는 분류에 맞는 손실을 씁니다.">
<LossSquares />
</LectureSlide>

<!--
오차의 크기 3이 0.6으로 줄어 정사각형 넓이인 제곱 손실은 9에서 0.36이 됩니다. 처음 기울기 −12와 학습률 0.1로 W를 0.5에서 1.7로 바꾸었습니다. 실제 사과 분류에는 과제에 맞는 손실을 씁니다.

참고
- Stanford CS231n, Loss 및 Gradient descent: https://cs231n.github.io/optimization-1/
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P43
concept: cnn-training
title: "CNN도 예측과 정답의 차이에서 배웁니다"
clicks: 8
---

<WeightTraceBeat v-slot="{ step, guide }">
<LectureSlide number="P43" concept="cnn-training" title="CNN도 예측과 정답의 차이에서 배웁니다" :lead="guide">
<NetworkDiagram v-if="step === 0" mode="training" />
<TrainingTermsPanel v-else-if="step === 3" topic="update" />
<WeightTrace v-else-if="step &lt; 6" :phase="step &lt; 3 ? step - 1 : step - 2" />
<LossLandscape v-else :step="step - 5" />
</LectureSlide>
</WeightTraceBeat>

<!--
마지막 세 번의 화살표는 같은 3차원 손실 지형에서 가중치를 세 번 갱신합니다. 지형은 고정이고 주황 점만 이동합니다. 전체 지형에서는 2W+b=4인 조합이 모두 손실 0이라서 최저점이 하나가 아닙니다. b=0인 파란 단면에서는 W=2가 유일한 최저점입니다. 실제 복잡한 신경망에서 매번 손실이 내려간다는 보장은 없습니다.

운영안: P44까지 한 묶음으로 비교합니다. 같은 구조임을 짚고 갱신과 고정의 차이만 설명합니다.

순전파로 사진에서 점수를 낸 다음, 그 점수를 사람이 붙인 정답과 비교해 손실을 계산합니다. 역전파로 각 가중치에 대한 손실의 기울기를 구합니다. 옵티마이저가 이를 이용해 Conv A, Conv B, Dense 2의 가중치와 편향을 갱신합니다. 여기서 ReLU·풀링·GAP에는 갱신할 가중치가 없습니다. 이 그림은 실제 학습 결과가 아닙니다. 다음은 P42의 숫자로 돌아갑니다. 순전파로 입력 2에 W 0.5를 곱하면 예측 1, 정답 4와 비교한 제곱 손실은 9입니다. 역전파에서는 출력에 대한 손실의 기울기 −6에 입력 2를 곱해 가중치의 기울기 −12를 구합니다. “아직 W는 얼마죠?” 0.5에 그대로 있습니다. 다음 화면에서 같은 출발점으로 학습률만 바꿔 봅니다. 학습률 0.05와 0.10은 각각 1.1과 1.7로 가는 두 대안입니다. 이어서 옵티마이저가 0.5 − 0.10 × (−12) = 1.7로 갱신합니다. 다시 순전파해야 예측 3.4와 손실 0.36이 나옵니다. 이 숫자 예제에 숨은 층이나 별도 편향은 없습니다. 다음 장에서 가중치를 고정하면 무엇이 달라지는지 묻습니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- PyTorch, Optimizing Model Parameters (배치·에폭·역전파와 갱신): https://docs.pytorch.org/tutorials/beginner/basics/optimization_tutorial.html
- 위키독스 07-05 역전파 이해하기: https://wikidocs.net/37406
-->

---
layout: lecture
lectureNumber: P44
concept: infer
title: "학습이 끝나면 새 사진에는 예측만 합니다"
---

<LectureSlide number="P44" concept="infer" title="학습이 끝나면 새 사진에는 예측만 합니다" lead="새 사진을 검사할 때는 가중치를 고정합니다. 아직 정답을 몰라도 점수를 계산할 수 있습니다.">
<NetworkDiagram mode="inference" />
</LectureSlide>

<!--
운영안: P43의 구조를 다시 설명하지 않고, 초록 가중치가 고정되었는지만 비교합니다.

P43과 달리 아래에서 가중치로 돌아가는 화살표가 없습니다. 추론은 사진만으로 점수를 내는 단계입니다. 검증에서는 그 점수를 따로 정답과 비교해 모델과 알림 기준을 고르고, 별도 테스트에서는 선택을 바꾸지 않습니다. 운영에서 새 로트의 점수가 달라져도 자동으로 가중치나 기준을 바꾸지는 않습니다. 조건별 알림과 놓침을 확인하고, 기준을 바꾼다면 별도 검증에서 고른 뒤 새 테스트로 확인합니다. 이 화면의 모든 층 고정과 다음 화면의 특징 추출부만 고정을 비교합니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P45
concept: transfer
title: "이미 배운 특징을 새 사과 문제에 씁니다"
---

<LectureSlide number="P45" concept="transfer" title="이미 배운 특징을 새 사과 문제에 씁니다" lead="추론할 때는 모든 층을 고정했습니다. 전이학습에서는 이미 배운 무늬를 활용하고 새 검사에 맞춰 분류기만 다시 학습할 수 있습니다.">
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
clicks: 4
---

<LessonSteps :at="4" v-slot="{ step }">
<LectureSlide number="P46" concept="cnn-learning-paths" title="정답 유무에 따라 특징을 쓰는 방식이 달라집니다" :lead="['정답 없이 특징값이 가까운 사진끼리 나눴습니다. 같은 묶음에 든 8과 9는 모두 정상일까요?', '이번에는 금속 부품입니다. 정상 부품과 한 점의 밝기만 비교해도 찍힘을 찾을 수 있을까요?', '정상인 빛 반사가 찍힘보다 기준과 더 멉니다. 밝기 차이의 기준만 바꿔 찍힘만 고를 수 있을까요?', '한 점에서 사진 전체로 넓혀 봅시다. 원본과의 거리가 모두 720인 세 고리 중 어느 것이 파손됐나요?', '정상 사진만 있을 때는 평소와 다른 후보를 찾습니다. 실제 불량인지 확인하려면 어떤 정보가 더 필요할까요?'][step]">
<AnomalyLesson :step="step" />
</LectureSlide>
</LessonSteps>

<!--
4분 운영 · 다음 화면으로만 넘겨도 전 과정을 볼 수 있습니다.
- 0:00–0:45 · 특징값 [1, 2, 8, 9]를 가까운 두 묶음으로 나눴습니다. “정상 8과 불량 9가 왜 같은 묶음에 들었을까요?”
- 0:45–1:30 · 다음 화면의 금속 부품에서 점선 안 한 곳의 밝기를 120과 비교합니다. A는 124로 차이 4, B는 68로 차이 52, C는 174로 차이 54입니다. “세 개 중 어느 부품이 불량일까요?” 원하면 후보 기준 30 → 53 → 55를 직접 바꿔 봅니다.
- 1:30–2:00 · 한 번 더 넘겨 정답 보기. 30이면 B와 C, 53이면 C만, 55면 후보가 없습니다. 찍힘 52를 고르면 정상 반사 54도 남습니다. 한 점에서 차이의 절댓값만 썼기 때문에 밝아졌는지 어두워졌는지도 구분하지 못합니다. 조명을 고정하거나 찍힘의 경계와 크기를 보면 어떨까요?
- 2:00–3:00 · “한 점이 아니라 사진 전체를 비교하면 될까요?” 원본 고리와 세 변형을 봅니다. 초록색은 원본과 다른 위치입니다. 조명은 256칸이 45씩, 이동과 파손은 각각 36칸이 120씩 다릅니다. 세 경우 모두 차이의 제곱합은 518,400이고 제곱근인 L2 거리는 720입니다. 이 예에서는 촬영 위치와 조명이 달라져도 테두리가 이어지면 정상, 깨지면 불량입니다. 같은 거리라는 말은 픽셀마다 똑같이 달라졌다는 뜻이 아닙니다. 그림과 값은 교육용이며 실제 모델의 출력이 아닙니다.
- 3:00–4:00 · 데이터별 방법. “깨진 부분을 몇 mm까지 허용할지는 누가 정할까요?” 현장 기준과 일관된 라벨이 있어야 원하는 차이를 배울 수 있습니다. 정상 사진만 있으면 낯선 후보를 찾을 수 있지만 불량을 얼마나 놓치는지는 검증하기 어렵습니다. 사진이 부족하면 조건별로 수집하고, 촬영이 안정적이고 규격이 명확하면 측정 규칙부터 시험합니다. 어떤 방법도 기준을 정할 때 쓰지 않은 새 부품으로 확인합니다. “배경이나 조명만 달라지면 어떨까요?”

참고
- Stanford CS231n, Lecture 2, PDF 47쪽: https://cs231n.stanford.edu/slides/2026/lecture_2.pdf#page=47
- 픽셀 L2 거리와 지각적 유사성: https://cs231n.github.io/classification/
- 원본을 가리거나 이동하고 색조를 바꾼 CS231n의 비교 아이디어를 직접 만든 흑백 고리로 재구성했습니다. 16×16 픽셀값으로 그림과 거리를 함께 계산합니다.
- PyTorch, ConvNet as fixed feature extractor: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
-->

---
layout: lecture
lectureNumber: P47
concept: overfit
title: "익숙한 배경 밖에서도 결함을 찾을까요?"
clicks: 1
---

<LessonSteps :at="1" v-slot="{ step }">
<LectureSlide number="P47" concept="overfit" title="익숙한 배경 밖에서도 결함을 찾을까요?" :lead="step ? '학습 사진에서도 자주 틀리면 과소적합, 학습 사진에 지나치게 맞춰 새 사진에서 성능이 떨어지면 과적합입니다.' : '모델이 껍질 손상 대신 배경색을 외웠다면 배경이 바뀐 사진에서 어떤 실수를 할까요?'">
<ShortcutComparison v-if="!step" />
<TrainingTermsPanel v-else topic="fit" />
</LectureSlide>
</LessonSteps>

<!--
P46은 밝기나 거리만으로 필요한 흠집을 가려내기 어렵다는 예였습니다. 여기서는 학습 사진 자체가 배경이라는 엉뚱한 단서를 줄 수 있다는 별개의 문제입니다. P13의 온전한 사과와 껍질이 벗겨진 사과를 그대로 가져왔습니다. 왼쪽 학습 예시에서는 두 배경만 보고도 정답을 맞힙니다. 오른쪽에서는 동일한 사과를 두고 배경만 뒤바꾸니, 이 가상의 규칙은 정상도 불량으로, 불량도 정상으로 답합니다. 이것이 배경이라는 지름길입니다. 실제 모델이 반드시 그렇게 배운다는 뜻도, 두 그림으로 성능을 측정했다는 뜻도 아닙니다. 학습 예시에 맞지만 새 자료에서 성능이 떨어지는 과적합은 이런 지름길 없이도 일어날 수 있습니다. 두 배경 모두에서 정상과 불량을 모으고, 학습에 쓰지 않은 사과의 결과를 조건별로 확인합니다. 다음 화살표에서는 세 교육용 학습 곡선을 같은 축으로 비교합니다. 두 손실이 높게 머물면 과소적합을 의심하고 모델 표현력·학습량이나 라벨을 확인합니다. 학습 손실이 더 낮아져도 검증 손실이 다시 오르면 과적합의 한 신호입니다. 검증 손실이 가장 낮은 에폭을 후보로 삼을 수 있지만 테스트는 최종 모델을 고른 뒤에만 엽니다. 곡선만으로 원인이나 현장 성능을 단정하지 않습니다. 다음은 검증 사진에서 오경보와 놓침을 어떤 숫자로 확인할지 살펴봅니다.

참고
- scikit-learn, Underfitting vs. Overfitting: https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html
- Geirhos 외, Shortcut Learning in Deep Neural Networks: https://arxiv.org/abs/2004.07780
- Stanford CS231n, Image Classification (배경 변화와 평가용 자료 분리): https://cs231n.github.io/classification/
- 교육용 합성 비교이며 학습되거나 배포된 모델의 성능 수치를 표시하지 않습니다.
-->
