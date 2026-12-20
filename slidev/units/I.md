---
layout: lecture
lectureNumber: P56
concept: visual-similarity
title: "무엇을 특징으로 삼느냐에 따라 닮은 신발이 달라집니다"
---

<LectureSlide number="P56" concept="visual-similarity" title="무엇을 특징으로 삼느냐에 따라 닮은 신발이 달라집니다" lead="사과를 알아볼 때 어떤 단서를 썼나요? 이번에는 신발의 색과 모양 중 무엇을 보느냐에 따라 가장 닮은 신발이 달라집니다.">
  <ShoeSimilarityLesson />
</LectureSlide>

<!--
보충 4분. 신발 4개를 먼저 읽고 ‘운동화를 더 찾고 싶은데 색이 같은 부츠를 고르면 도움이 될까?’라고 묻습니다. 모양과 색이라는 두 묶음 가운데 어느 쪽이 오늘의 질문에 더 맞는지 고릅니다. 한 그림을 숫자 묶음으로 나타낸 것이 특징 표현입니다. 모델이 학습한 특징 벡터는 임베딩이라고도 부르며 실제로는 두 칸보다 많을 수 있습니다. 수치는 직접 만든 예로 모델 출력이 아닙니다.
-->

---
layout: lecture
lectureNumber: P57
concept: embedding-neighbors
title: "특징 공간에서 가까운 신발을 찾아봅니다"
---

<LectureSlide number="P57" concept="embedding-neighbors" title="특징 공간에서 가까운 신발을 찾아봅니다" lead="가상 좌표에서 잰 거리는 특징이 얼마나 비슷한지 나타냅니다. 픽셀 사이 거리나 정확도가 아닙니다.">
  <ShoeSimilarityLesson interactive />
</LectureSlide>

<!--
보충 4분. A의 모양 좌표 (2,2)와 B의 (3,2)는 가로 한 칸만 달라 거리 1입니다. A의 색 좌표 (1,7)와 C의 (2,7)도 거리는 1이지만 가장 가까운 신발이 바뀝니다. 실습은 두 좌표의 차이를 제곱해 더한 뒤 제곱근을 구하는 유클리드 거리를 씁니다. 가중치를 갱신하는 학습이 아니라 같은 특징표에 있는 사진들의 검색입니다. 실제 측정값을 섞을 때는 한 특징의 값 범위가 결과를 지배할 수 있습니다. 기준 A를 그대로 두고 ‘색 특징’을 한 번 바꾼 뒤 순위까지 확인합니다. “우리는 숫자를 미리 정했죠. 이름표 없이 모델이 특징을 배우려면, 무엇으로 틀린 정도를 잴까요?” 하고 P58로 넘깁니다.
-->

---
layout: lecture
lectureNumber: P58
concept: masked-learning
title: "가린 부분의 원래 픽셀로 배울 수 있습니다"
clicks: 1
---

<LectureSlide number="P58" concept="masked-learning" title="가린 부분의 원래 픽셀로 배울 수 있습니다" lead="검색에 쓸 특징을 이름표 없이 어떻게 배울까요? 사진 일부를 가리고 원래 픽셀을 맞히며 배우는 자기지도 학습을 살펴봅니다.">
  <MaskedPatchDemo />
</LectureSlide>

<!--
보충 6분. 왼쪽에서 가린 위치를 살피고 가운데의 직접 그린 예측을 가리킵니다. “이 끈 두 줄이 원래 그림과 같을까요?” 한 답을 들은 뒤 한 번 넘겨 원래 픽셀 보기 단계에서 같은 자리의 비스듬한 세 줄을 보여 주고 비교합니다. 왼쪽 입력은 계속 가려집니다. 학습할 때는 모델의 예측과 원래 픽셀의 차이를 줄이도록 가중치를 바꿀 수 있습니다. 사람의 분류 라벨이 없어도 같은 이미지가 학습 목표를 제공합니다. 이 화면 자체는 추론이나 학습을 하지 않습니다.
-->

---
layout: lecture
lectureNumber: P59
concept: learning-signals
title: "무엇에서 학습 신호를 얻는지 비교합니다"
clicks: 1
---

<LectureSlide number="P59" concept="learning-signals" title="무엇에서 학습 신호를 얻는지 비교합니다" lead="사람이 붙인 이름, 사진끼리의 관계, 가리기 전 픽셀 중 무엇으로 틀린 답을 알 수 있을까요?">
  <ShoeLearningCheck />
</LectureSlide>

<!--
보충 4분. 이름 분류에는 사람의 정답, 가린 칸 맞히기에는 같은 이미지에 있던 원래 픽셀이 쓰입니다. 여기서 거리 순서는 이미 정해진 특징의 활용이지 학습법 자체가 아님을 분리합니다. 자기지도로 배운 특징을 분류나 검색에 가져올 수 있지만 용도별 정답으로 별도 평가합니다. 이 장에서 보충 수업을 마무리합니다.
-->
