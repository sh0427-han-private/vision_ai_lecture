---
layout: lecture
lectureNumber: P53
concept: workflow
title: "사진 입력에서 놓친 불량까지 연결합니다"
---

<LectureSlide number="P53" concept="workflow" title="사진 입력에서 놓친 불량까지 연결합니다" lead="처음에 본 사과로 돌아갑니다. 준비할 때 필요한 것과, 라인에서 새 사진을 처리할 때 필요한 것은 다릅니다." foot="정상·불량을 검사하는 예입니다. 새 조건에서는 알림뿐 아니라 놓친 불량도 확인합니다.">
<InspectionFlow />
</LectureSlide>

<!--
운영안: 한 문장으로 학습과 추론의 차이를 회고하고, P54 사례로 이동합니다.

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

<LectureSlide number="P54" concept="project-iterate" title="실패 사진을 보고 다음 검사를 설계합니다" lead="조명이 바뀐 날, 같은 기준인데 100건 중 알림이 31건 왔다고 가정해 봅시다. 무엇부터 확인할까요?" foot="알림 여부와 상관없이 표본을 검사합니다. 사과마다 묶어 나누고, 기준을 고정한 채 조명별 놓침과 오경보를 셉니다.">
<DriftCase />
</LectureSlide>

<!--
조명이 바뀐 뒤 알림 31건은 별도 운영일의 가정입니다. P48 검증 예의 알림 22건은 이미 정답이 있지만 새 운영일의 정답은 아직 모릅니다. 알림 증가만으로 결함 증가나 모델 성능 저하를 결론 내리지 않습니다. 알림 여부와 관계없이 조명별 표본에 라벨을 붙입니다. 놓친 비율은 실제 불량, 오경보 비율은 실제 정상을 분모로 합니다. 새 데이터를 재학습에 쓰면 원본 사과·원본 영상 기준으로 재분할하고 독립 테스트를 구성합니다. 두 사진은 0.48배 화면 밝기 변경이며 성능을 측정한 결과는 아닙니다.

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

<LectureSlide number="P55" concept="project-check" title="처음 보는 사과를 검사하는 과정을 설명합니다" lead="네 질문에 먼저 답해 보고, 각 질문을 눌러 설명을 비교하세요." foot="본편 120분을 마칩니다. 보충 18분에서는 사진의 특징으로 닮은 사진을 찾고, 이미지 자체에서 배우는 예를 봅니다.">
<RecapQuestions />
</LectureSlide>

<!--
본편 마무리에서는 네 질문을 오래 다시 설명하지 말고 답을 한 문장으로 받아 확인합니다. 마무리로 새 조명에서 불량을 놓치면 어떤 사진, 정답, 평가 기준을 바꿀지 묻습니다.
-->
