---
layout: lecture
lectureNumber: P37
concept: dataset
title: "운영 중 만날 조건을 사진에 담습니다"
---

<LectureSlide number="P37" concept="dataset" title="운영 중 만날 조건을 사진에 담습니다" lead="정상과 불량을 밝은 곳에서도, 어두운 곳에서도 모읍니다. 어두워져도 같은 반점의 정답은 바뀌지 않습니다." foot="불량만 어둡게 찍으면 모델이 반점 대신 밝기를 단서로 삼을 수 있습니다. 촬영 조건과 정답을 따로 기록합니다.">
<DatasetConditions />
</LectureSlide>

<!--
각 행의 오른쪽은 같은 사과 사진에 화면 밝기 변환을 적용한 것입니다. 네 장을 독립 촬영처럼 세지 않습니다. 현장에서는 같은 불량 기준을 적용하고 실제 조명에서 정상·불량 사진을 따로 모읍니다.

참고
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
-->

---
layout: lecture
lectureNumber: P38
concept: split
title: "학습·검증·테스트는 서로 다른 일을 합니다"
---

<LectureSlide number="P38" concept="split" title="학습·검증·테스트는 서로 다른 일을 합니다" lead="학습은 가중치를 맞추고, 검증은 모델과 알림 기준을 고릅니다. 테스트는 선택을 마칠 때까지 따로 둡니다." foot="700·150·150장은 교육용 예시입니다. 최종 테스트 결과를 보고 다시 고르면 그 테스트는 더 이상 독립 평가가 아닙니다.">
<StudySplit />
</LectureSlide>

<!--
개수보다 그룹을 먼저 정합니다. 모델 종류, 학습 설정, 점수를 알림으로 바꿀 기준은 검증용 사진으로 고릅니다. 모델과 기준을 확정한 다음, 따로 남겨 둔 테스트 사과에서 한 번 평가합니다.

참고
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P39
concept: leakage
title: "같은 사과의 사진을 한 집합에 모읍니다"
clicks: 1
---

<LectureSlide number="P39" concept="leakage" title="같은 사과의 사진을 한 집합에 모읍니다" lead="영상에서 같은 사과 A가 연속 두 장(A1·A2)에 찍혔다고 가정합니다. 어느 분할에서 이미 본 사과로 시험하게 될까요?" foot="처음 보는 사과를 평가하려면 같은 사과의 모든 사진을 함께 묶습니다. 다른 영상에 다시 찍혀도 같은 그룹입니다.">
<SplitLab />
</LectureSlide>

<!--
처음에는 C1이 학습에, C2가 테스트에 있습니다. 한 번 넘겨 사과별로 묶으면 같은 사과가 여러 집합에 나온 경우가 4개에서 0개로 줄어드는 것을 봅니다. 개체마다 같은 사진을 약간 달리 잘라 두 프레임을 예시합니다. 실제 연속 촬영 자료는 아닙니다. 새 사과 평가에서는 영상이나 날이 달라도 같은 사과는 합칩니다. 개체를 추적할 수 없는 경우에는 관련 프레임이 집합을 넘나들지 않도록 영상 또는 촬영 묶음을 분할 단위로 삼되, 이것만으로 개체가 겹치지 않는다고 보장하지 않습니다.

참고
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
-->

---
layout: lecture
lectureNumber: P40
concept: augment
title: "사진을 자르거나 확대하면 정답 위치도 옮깁니다"
---

<LectureSlide number="P40" concept="augment" title="사진을 자르거나 확대하면 정답 위치도 옮깁니다" lead="학습용 사진을 잘라 확대합니다. 불량이라는 정답은 그대로지만, 반점을 가리키는 박스의 좌표는 달라집니다." foot="이런 데이터 증강은 학습용에만 적용합니다. 원본과 변환본을 검증이나 테스트로 나누지 않습니다.">
<AppleComparisons :cases="[[&quot;기준 이미지&quot;,&quot;사과와 정답 박스&quot;,{&quot;mode&quot;:&quot;box&quot;}],[&quot;같은 내용 확대&quot;,&quot;사과 위치를 확대하면 박스도 함께 확대&quot;,{&quot;mode&quot;:&quot;box&quot;,&quot;zoom&quot;:true}]]" />
</LectureSlide>

<!--
P39에서 한 묶음으로 나눈 뒤 학습용 사진만 바꿉니다. 오른쪽 확대 예에서 반점을 가리키는 박스도 사진과 함께 움직이는 것을 짚습니다. 마스크에도 같은 위치 변환을 적용하고, 반점 전체가 잘려 나갔다면 위치 정답을 그대로 쓰지 않습니다. 사진과 정답을 준비했으니, 다음에는 모델의 어떤 값이 바뀌는지 봅니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
-->
