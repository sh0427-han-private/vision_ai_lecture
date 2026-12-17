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
위쪽에서 기준을 고르고 고정했다면, 아래쪽은 그 기준을 새 사진에 쓰는 과정입니다. 두 줄을 한 번씩 가리킨 뒤 “알림이 안 울린 사진은 누가 볼까요?” 하고 묻습니다. 전체 절차를 다시 읽기보다, 이 질문을 P54의 새 조명 사례로 가져갑니다.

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
막대 두 개를 가리키고 “알림이 31건이면 불량이 늘었다고 할 수 있을까요?”라고 물은 뒤 한 답을 기다립니다. 조명이 바뀐 뒤 알림 31건은 별도 운영일의 가정입니다. P48 검증 예의 알림 22건은 이미 정답이 있지만 새 운영일의 정답은 아직 모릅니다. 알림 증가만으로 결함 증가나 모델 성능 저하를 결론 내리지 않습니다. 알림 여부와 관계없이 조명별 표본에 라벨을 붙입니다. 놓친 비율은 실제 불량, 오경보 비율은 실제 정상을 분모로 합니다. 새 데이터를 재학습에 쓰면 원본 사과·원본 영상 기준으로 재분할하고 독립 테스트를 구성합니다. 두 사진은 0.48배 화면 밝기 변경이며 성능을 측정한 결과는 아닙니다.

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
clicks: 1
---

<LectureSlide number="P55" concept="project-check" title="처음 보는 사과를 검사하는 과정을 설명합니다" lead="네 질문에 한 문장씩 답해 보세요. 한 번 더 넘기면 답을 비교할 수 있습니다." foot="본편 120분을 마칩니다. 보충 18분에서는 사진의 특징으로 닮은 사진을 찾고, 이미지 자체에서 배우는 예를 봅니다.">
<RecapQuestions />
</LectureSlide>

<!--
“처음 사과 사진에 어떤 결정을 내릴지, 이제 여러분이 설명해 주세요.” 네 질문에 대한 짧은 답을 듣고, 한 번 넘겨 네 답을 함께 확인합니다. 시간이 빠듯하면 마지막 ‘알림이 없는 사과’에 집중합니다.

본편은 여기서 끝냅니다. 보충을 이어갈 때만 “사과의 작은 단서를 검사에 썼죠. 이번에는 사진의 특징으로 닮은 사진을 찾아볼게요.”라고 말한 뒤 오른쪽으로 진행합니다.
-->
