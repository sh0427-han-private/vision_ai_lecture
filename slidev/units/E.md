---
layout: lecture
lectureNumber: P37
concept: dataset
title: "운영 중 만날 조건을 사진에 담습니다"
---

<LectureSlide number="P37" concept="dataset" title="운영 중 만날 조건을 사진에 담습니다" lead="정상 사과, 작은 결함, 다른 조명에서의 결함이 모두 데이터에 있는지 살펴봅니다." foot="촬영 조건뿐 아니라 같은 불량 기준을 일관되게 적용했는지도 확인합니다.">
<AppleComparisons :cases="[[&quot;정상&quot;,&quot;정상 라벨&quot;,{&quot;normal&quot;:true}],[&quot;작은 결함&quot;,&quot;불량 라벨&quot;,{&quot;mode&quot;:&quot;mark&quot;}],[&quot;다른 조명&quot;,&quot;같은 불량 기준&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;filter&quot;:&quot;brightness(.48)&quot;}]]" />
</LectureSlide>

<!--
세 예시를 모두 독립 촬영처럼 세지 않습니다. 오른쪽은 같은 불량 이미지의 화면 변환입니다. 실제로는 촬영 조건을 로그로 남깁니다.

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

<LectureSlide number="P38" concept="split" title="학습·검증·테스트는 서로 다른 일을 합니다" lead="학습용은 가중치를 맞추고, 검증용은 모델과 기준을 고르는 데 씁니다. 테스트는 기준을 정한 뒤 확인합니다." foot="700·150·150장은 교육용 예시입니다. 같은 사과의 사진은 집합을 넘나들지 않게 합니다.">
<ConceptCards :items="[[&quot;학습 · Train&quot;,&quot;가중치 갱신에 사용&quot;,&quot;700장&quot;],[&quot;검증 · Validation&quot;,&quot;모델 및 임계값 선택&quot;,&quot;150장&quot;],[&quot;테스트 · Test&quot;,&quot;기준을 고정한 뒤 최종 확인&quot;,&quot;150장&quot;]]" flow />
</LectureSlide>

<!--
개수보다 그룹을 먼저 정합니다. 동일 개체가 여러 촬영에 포함되면 개체 기준을, 적절한 경우 영상 또는 촬영 세션 기준을 사용합니다.

참고
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P39
concept: leakage
title: "같은 사과의 사진을 한 집합에 모읍니다"
---

<LectureSlide number="P39" concept="leakage" title="같은 사과의 사진을 한 집합에 모읍니다" lead="사진 수는 동일합니다. 두 분할 방식을 바꿔 어느 사과가 여러 집합에 겹치는지 확인하세요." foot="A1과 A2는 같은 사과 A의 사진입니다. 집합 사이 중복은 새 사과에서의 성능을 가릴 수 있습니다.">
<SplitLab />
</LectureSlide>

<!--
학생에게 A의 두 영상이 서로 다른 세션이면 어떻게 분할할지 묻습니다. 새 사과 평가의 경우 세션이 달라도 A는 합칩니다.

참고
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
-->

---
layout: lecture
lectureNumber: P40
concept: augment
title: "사진을 자르거나 확대하면 정답 위치도 옮깁니다"
---

<LectureSlide number="P40" concept="augment" title="사진을 자르거나 확대하면 정답 위치도 옮깁니다" lead="사과 사진을 확대했을 때, 불량 박스가 계속 같은 반점을 가리키는지 비교합니다." foot="데이터 증강(Augmentation)은 학습 자료에 적용하고 변환에 맞춰 박스와 마스크를 갱신합니다.">
<AppleComparisons :cases="[[&quot;기준 이미지&quot;,&quot;사과와 정답 박스&quot;,{&quot;mode&quot;:&quot;box&quot;}],[&quot;같은 내용 확대&quot;,&quot;사과 위치를 확대하면 박스도 함께 확대&quot;,{&quot;mode&quot;:&quot;box&quot;,&quot;zoom&quot;:true}]]" />
</LectureSlide>

<!--
같은 SVG 좌표계에서 원본과 박스를 함께 변환한 예입니다. 원본이 학습 집합에 있으면 변환본도 학습 집합에 둡니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
- scikit-learn, Cross-validation iterators for grouped data: https://scikit-learn.org/stable/modules/cross_validation.html#cross-validation-iterators-for-grouped-data
-->
