---
layout: lecture
lectureNumber: P53
concept: workflow
title: "사진 입력에서 놓친 불량까지 연결합니다"
---

<LectureSlide number="P53" concept="workflow" title="사진 입력에서 놓친 불량까지 연결합니다" lead="픽셀, 특징, 가중치, 평가가 사과 검사에서 어떤 역할을 했는지 흐름을 다시 따라갑니다." foot="검사 질문부터 정해야 사진과 정답, 평가에 필요한 항목을 정할 수 있습니다.">
<InspectionFlow />
</LectureSlide>

<!--
같은 질문에서 단계별로 사람이 결정해야 하는 요구사항을 묻습니다. 새 사진에서 성능이 낮으면 필요한 촬영 조건과 라벨을 다시 정합니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P54
concept: project-iterate
title: "실패 사진을 보고 다음 검사를 설계합니다"
---

<LectureSlide number="P54" concept="project-iterate" title="실패 사진을 보고 다음 검사를 설계합니다" lead="어두운 조명에서 반점을 놓쳤다고 가정해 봅시다. 아래는 사진의 밝기를 낮춘 예시입니다. 같은 사과의 사진은 한 집합에만 넣습니다." foot="검증에서 고른 기준을 고정한 뒤, 따로 남겨 둔 사과로 조명별 놓침을 비교합니다.">
<AppleComparisons compact :cases="[['불량 사진도 모으고', '작은 반점을 놓치는지 봅니다', { mode: 'mark', filter: 'brightness(.48)' }], ['정상 사진도 모읍니다', '반점이 없는데도 알림이 울리는지 봅니다', { normal: true, filter: 'brightness(.48)' }]]" />
<GroupedRetest />
</LectureSlide>

<!--
두 사진은 서로 다른 교육용 사과의 화면 밝기를 각각 0.48배로 낮춘 예입니다. 실제 촬영이나 테스트 성능 측정 결과가 아닙니다. 새 조명에서 놓친 불량을 찾고, 그 조건을 더 수집하되 기존 평가용 그룹과는 섞지 않는 판단을 설명하게 합니다.

참고
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P55
concept: project-check
title: "처음 보는 사과를 검사하는 과정을 설명합니다"
---

<LectureSlide number="P55" concept="project-check" title="처음 보는 사과를 검사하는 과정을 설명합니다" lead="네 질문에 먼저 답해 보고, 각 질문을 눌러 설명을 비교하세요." foot="새 조명에서 불량을 놓쳤다면 어떤 사진과 정답을 더 모을지 설명해 보세요.">
<RecapQuestions />
</LectureSlide>

<!--
수강생에게 네 질문을 자신의 말로 설명하게 합니다. 마무리로 새 조명에서 불량을 놓치면 어떤 사진, 정답, 평가 기준을 바꿀지 묻습니다.
-->
