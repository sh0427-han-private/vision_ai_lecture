---
layout: lecture
lectureNumber: P53
concept: workflow
title: "사진 입력에서 놓친 불량까지 연결합니다"
---

<LectureSlide number="P53" concept="workflow" title="사진 입력에서 놓친 불량까지 연결합니다" lead="같은 웨이퍼 영역 검사를 준비할 때와 라인에서 새 영역을 확인할 때를 나눠 봅니다." foot="검증에서 고른 기준 0.50은 그대로 씁니다. 기준 이상이면 추가 확인이 필요한 후보이지, 불량 확정은 아닙니다.">
<InspectionFlow />
</LectureSlide>

<!--
위쪽은 서로 다른 웨이퍼로 학습·검증·테스트하는 준비, 아래쪽은 그 기준으로 새 영역에 알림을 내는 운영입니다. 0.60인 가상 영역에서 알림이 울릴 뿐 정답은 아직 모릅니다. 두 줄을 한 번씩 가리킨 뒤 “알림이 안 울린 사진은 누가 볼까요?” 하고 묻습니다. 전체 절차를 다시 읽기보다, 이 질문을 P54의 새 조명 사례로 가져갑니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P54
concept: project-iterate
title: "실패 사진을 보고 다음 검사를 설계합니다"
---

<LectureSlide number="P54" concept="project-iterate" title="실패 사진을 보고 다음 검사를 설계합니다" lead="조명이 바뀐 다른 운영일입니다. 고정 기준 0.50에서 영역 100곳 중 알림이 31건 왔다면, 불량이 늘었다고 말할 수 있을까요?" foot="먼저 알림 유무를 모두 포함해 정답을 확인합니다. 새 자료로 다시 평가할 때는 같은 웨이퍼의 영역을 한 묶음에 둡니다.">
<DriftCase />
</LectureSlide>

<!--
막대 두 개를 가리키고 “알림이 31건이면 불량이 늘었다고 할 수 있을까요?”라고 물은 뒤 한 답을 기다립니다. 조명이 바뀐 뒤 알림 31건은 별도 운영일의 가정입니다. P48 검증 예의 알림 22건은 이미 정답이 있지만 새 운영일의 정답은 아직 모릅니다. 알림 증가만으로 결함 증가나 모델 성능 저하를 결론 내리지 않습니다. 조건별 놓침과 오경보를 확인하려면 알림이 난 영역과 안 난 영역 양쪽에서 표본을 뽑아 정답을 확인합니다. 놓친 비율은 실제 불량, 오경보 비율은 실제 정상을 분모로 합니다. 표본 비율이 다르면 단순 표본 건수를 전체 비율로 읽지 않습니다. 같은 웨이퍼의 여러 영역이나 영상은 한 분할에 넣습니다. 재학습에 쓴 웨이퍼와 실제 최종 평가에 남겨 둔 웨이퍼를 섞지 않습니다. 두 그림은 같은 도식의 밝기만 바꾼 설명용이며 실측이 아닙니다.

참고
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P55
concept: project-check
title: "처음 보는 웨이퍼를 검사하는 과정을 설명합니다"
clicks: 1
---

<LectureSlide number="P55" concept="project-check" title="처음 보는 웨이퍼를 검사하는 과정을 설명합니다" lead="픽셀에서 특징을 만들고, 모델을 고정하고, 새 조건에서 오류를 확인합니다. 네 질문에 답한 뒤 한 번 넘겨 비교하세요." foot="본편 120분을 마칩니다. 보충 18분에서는 사진의 특징으로 닮은 사진을 찾고, 이미지 자체에서 배우는 예를 봅니다.">
<RecapQuestions />
</LectureSlide>

<!--
“처음 보는 웨이퍼에서 경보가 안 나면, 그대로 통과시켜도 될까요?” 처음에는 사과와 그림에서 단서를 배웠고, 지금은 그 과정이 새 검사에 이어지는지 정리합니다. 네 질문에 대한 짧은 답을 듣고, 한 번 넘겨 네 답을 함께 확인합니다. 시간이 빠듯하면 마지막 ‘알림이 없는 웨이퍼 영역’에 집중합니다.

본편은 여기서 끝냅니다. 보충을 이어갈 때만 “같은 사진에서도 어떤 특징을 고를지 먼저 정했죠. 이어서 그 특징이 사진 검색에 어떻게 쓰이는지 봅시다.”라고 말한 뒤 오른쪽으로 진행합니다.
-->
