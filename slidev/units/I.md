---
layout: lecture
lectureNumber: P56
concept: visual-similarity
title: "무엇을 특징으로 삼느냐에 따라 닮은 신발이 달라집니다"
---

<LectureSlide number="P56" concept="visual-similarity" title="무엇을 특징으로 삼느냐에 따라 닮은 신발이 달라집니다" lead="같은 네 신발입니다. 파란 운동화 A를 기준으로 모양을 보느냐, 색을 보느냐에 따라 무엇이 가장 가까울까요?" foot="가까울수록 고른 특징이 비슷합니다. 같은 종류나 같은 제품이라는 뜻은 아닙니다. 좌표는 설명용입니다.">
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

<LectureSlide number="P57" concept="embedding-neighbors" title="특징 공간에서 가까운 신발을 찾아봅니다" lead="기준 신발과 특징을 바꿔 보세요. 비교할 네 그림은 그대로인데 거리에 따른 순서는 달라질까요?" foot="두 좌표의 차이를 제곱해 더하고 제곱근을 구한 거리입니다. 수치는 손으로 만든 예시이며 모델을 학습시킨 결과가 아닙니다.">
  <ShoeSimilarityLesson interactive />
</LectureSlide>

<!--
보충 4분. A의 모양 좌표 (2,2)와 B의 (3,2)는 가로 한 칸만 달라 거리 1입니다. A의 색 좌표 (1,7)와 C의 (2,7)도 거리는 1이지만 가장 가까운 신발이 바뀝니다. 실습은 유클리드 거리를 씁니다. 실제 측정값을 섞을 때 단위와 눈금 차이 때문에 한 특징이 결과를 지배할 수 있으며, 표현과 거리의 유용성은 다시 확인해야 합니다.
-->

---
layout: lecture
lectureNumber: P58
concept: masked-learning
title: "가린 부분의 원래 픽셀로 배울 수 있습니다"
---

<LectureSlide number="P58" concept="masked-learning" title="가린 부분의 원래 픽셀로 배울 수 있습니다" lead="같은 파란 운동화입니다. 일부를 가리면, 무엇을 정답으로 삼아 그 부분을 맞히도록 학습할 수 있을까요?" foot="이미지에서 직접 학습 목표를 만드는 자기지도 학습의 한 예입니다. 이 화면은 그림을 가리고 공개할 뿐, 모델이 예측하지 않습니다.">
  <MaskedPatchDemo />
</LectureSlide>

<!--
보충 6분. 가린 칸을 먼저 예상하게 하고 ‘원래 픽셀 보기’를 누릅니다. 학습할 때 모델은 일부가 가려진 입력만 보고 값을 예측합니다. 그 예측을 원래 이미지의 같은 위치에 있는 픽셀과 비교해 학습할 수 있습니다. 사람의 카테고리 라벨은 필요하지 않지만 원래 이미지가 학습 목표로 필요합니다. 화면은 원본 그림의 동일 영역을 표시하는 시연이며 실제 모델 재구성 결과가 아닙니다.
-->

---
layout: lecture
lectureNumber: P59
concept: learning-signals
title: "무엇에서 학습 신호를 얻는지 비교합니다"
---

<LectureSlide number="P59" concept="learning-signals" title="무엇에서 학습 신호를 얻는지 비교합니다" lead="신발 이름을 맞히는 일, 닮은 사진을 찾는 일, 가린 픽셀을 맞히는 일에서 필요한 정보는 같을까요?" foot="배운 특징을 새 과제에 재사용할 수는 있지만, 가까운 거리나 복원 성공이 분류나 품질 검사의 정확도를 보장하지는 않습니다.">
  <ShoeLearningCheck />
</LectureSlide>

<!--
보충 4분. 이름 분류에는 사람의 정답, 가린 칸 맞히기에는 같은 이미지에 있던 원래 픽셀이 쓰입니다. 여기서 거리 순서는 이미 정해진 특징의 활용이지 학습법 자체가 아님을 분리합니다. 자기지도로 배운 특징을 분류나 검색에 가져올 수 있지만 용도별 정답으로 별도 평가합니다. 이 장에서 보충 수업을 마무리합니다.
-->
