---
layout: lecture
lectureNumber: P37
concept: dataset
title: "운영 중 만날 조건을 사진에 담습니다"
---

<LectureSlide number="P37" concept="dataset" title="운영 중 만날 조건을 사진에 담습니다" lead="웨이퍼의 흠집도 사과 반점처럼 조명에 따라 다르게 보입니다. 실제 검사에서는 밝을 때도 어두울 때도 정상과 불량을 함께 모읍니다." foot="불량만 어둡게 찍으면 모델이 반점 대신 밝기를 단서로 삼을 수 있습니다. 촬영 조건과 정답을 따로 기록합니다.">
<DatasetConditions />
</LectureSlide>

<!--
오른쪽 두 칸은 왼쪽 사진의 밝기만 바꿨으므로 네 장을 독립 촬영처럼 세지 않습니다. 웨이퍼 표면이 밝거나 어둡게 보여도 흠집의 정답은 같습니다. 현장에서는 실제 조명과 장비 조건마다 정상·불량을 모으고, 촬영 조건은 검사 정답과 별도로 기록합니다.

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

<LectureSlide number="P38" concept="split" title="학습·검증·테스트는 서로 다른 일을 합니다" lead="학습으로 가중치를 맞추고, 검증에서 모델과 알림 기준을 고릅니다. 테스트에선 모델과 기준을 둘 다 고정합니다." foot="700·150·150장은 교육용 예시입니다. 최종 테스트 결과를 보고 다시 고르면 그 테스트는 더 이상 독립 평가가 아닙니다.">
<StudySplit />
</LectureSlide>

<!--
개수보다 그룹을 먼저 정합니다. 모델 종류와 학습 설정, 점수를 알림으로 바꿀 기준은 검증에서 고릅니다. 모델과 기준을 확정하고 보지 않은 테스트 그룹을 엽니다. 운영에서 새 조명이나 로트의 알림이 늘면 조건별로 기록합니다. 기준을 다시 맞추려면 새 검증에서 고르고, 그 선택에 쓰지 않은 별도의 시험 그룹으로 한 번 더 평가합니다.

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

<LectureSlide number="P39" concept="leakage" title="같은 사과의 사진을 한 집합에 모읍니다" lead="낱장 분할에서는 같은 사과 C1·C2가 학습과 테스트로 갈립니다. 새 사과를 평가하려면 어떻게 묶어야 할까요?" foot="현장도 같은 웨이퍼의 사진은 한 집합에 둡니다. 새 로트에서도 통할지 보려면 로트를 통째로 시험용으로 남깁니다.">
<SplitLab />
</LectureSlide>

<!--
처음에는 C1이 학습에, C2가 테스트에 있습니다. 한 번 넘겨 사과별로 묶으면 같은 사과가 여러 집합에 나온 경우가 4개에서 0개로 줄어드는 것을 봅니다. 개체마다 같은 사진을 약간 달리 잘라 두 프레임을 예시합니다. 실제 연속 촬영 자료는 아닙니다. 새 웨이퍼 평가에서는 영상이나 날이 달라도 같은 웨이퍼는 한 그룹입니다. 물체 ID가 없다면 관련 프레임이 집합을 넘지 않도록 원본 영상이나 촬영 묶음부터 나눕니다. 이 방법만으로 다른 영상에 재등장한 웨이퍼까지 구별되지는 않습니다. 새 로트(생산 묶음)에 적용하려면 로트를 통째로 따로 둡니다.

참고
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
-->

---
layout: lecture
lectureNumber: P40
concept: augment
title: "사진을 자르거나 확대하면 정답 위치도 옮깁니다"
---

<LectureSlide number="P40" concept="augment" title="사진을 자르거나 확대하면 정답 위치도 옮깁니다" lead="왼쪽 사진을 잘라 확대해도 새로 촬영한 사진은 아닙니다. 반점의 정답 박스도 사진을 따라 옮깁니다." foot="촬영한 묶음을 먼저 나눈 뒤 학습용 사진만 증강합니다. 원본과 변환본은 다른 집합에 두지 않습니다.">
<AppleComparisons :cases="[[&quot;기준 이미지&quot;,&quot;사과와 정답 박스&quot;,{&quot;mode&quot;:&quot;box&quot;}],[&quot;같은 내용 확대&quot;,&quot;사과 위치를 확대하면 박스도 함께 확대&quot;,{&quot;mode&quot;:&quot;box&quot;,&quot;zoom&quot;:true}]]" />
</LectureSlide>

<!--
P39의 그림은 같은 개체를 반복 촬영하는 경우를 설명하기 위한 합성 예시입니다. P40의 오른쪽은 한 원본을 잘라 확대해 만든 증강본입니다. 둘 다 별개 시험 표본으로 세지 않습니다. 먼저 그룹을 나누고 학습용에만 증강을 적용합니다. 오른쪽 확대 예에서 반점 박스도 함께 옮겨진 것을 짚습니다. 마스크에도 같은 위치 변환을 적용하고, 반점 전체가 잘려 나갔다면 위치 정답을 그대로 쓰지 않습니다. 사진과 정답을 준비했으니, 다음에는 모델의 어떤 값이 바뀌는지 봅니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
-->
