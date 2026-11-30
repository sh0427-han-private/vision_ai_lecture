---
layout: lecture
lectureNumber: P14
concept: task
title: "검사 질문이 달라지면 정답 형식도 달라집니다"
---

<LectureSlide number="P14" concept="task" title="검사 질문이 달라지면 정답 형식도 달라집니다" lead="같은 사과를 대상으로 분류, 검출, 분할을 골라 각각 어떤 답이 필요한지 비교하세요." foot="분류는 사진 전체, 검출은 위치, 분할은 픽셀 영역을 답합니다.">
<TaskExamples />
</LectureSlide>

<!--
먼저 사진이 정상인지 묻고, 그다음 어디가 불량인지 묻습니다. 세 항목을 눌러 정답의 형식이 어떻게 달라지는지 확인합니다.

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
-->

---
layout: lecture
lectureNumber: P15
concept: rules
title: "판단 규칙은 사람이 조건을 적습니다"
---

<LectureSlide number="P15" concept="rules" title="판단 규칙은 사람이 조건을 적습니다" lead="간단한 계산에서는 규칙을 한 번 정해 다른 입력에도 그대로 적용할 수 있습니다." foot="어떤 예외를 포함할지 정하는 일도 규칙 설계에 포함됩니다.">
<ConceptCards :items="[[&quot;입력 ①&quot;,&quot;같은 더하기 규칙으로 계산합니다.&quot;,&quot;1 + 1&quot;],[&quot;사람이 정한 규칙&quot;,&quot;두 수를 더한 값을 돌려줍니다.&quot;,&quot;add(a, b)&quot;],[&quot;입력 ②&quot;,&quot;입력을 바꾸어도 규칙은 같습니다.&quot;,&quot;2 + 1&quot;]]" flow />
<p class="featured-stat">add(1, 1) = 2    ·    add(2, 1) = 3</p>
</LectureSlide>

<!--
더하기 함수 두 번 실행을 예로 듭니다. 사람이 설정한 규칙은 다음 장 사진에서 조건을 늘려야 할 수 있습니다.
-->

---
layout: lecture
lectureNumber: P16
concept: rules-image
title: "갈색을 찾는 규칙은 어두워져도 통할까요?"
---

<LectureSlide number="P16" concept="rules-image" title="갈색을 찾는 규칙은 어두워져도 통할까요?" lead="두 사진은 같은 반점을 보여 줍니다. 사진별로 갈색 범위를 어디에 두어야 할지 생각해 보세요." foot="사진과 정답으로 학습할 때도 사람이 불량 기준을 정합니다.">
<AppleComparisons :cases="[[&quot;조명이 밝음&quot;,&quot;반점이 있는 불량 사진&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;zoom&quot;:true}],[&quot;조명이 어두움&quot;,&quot;같은 반점이 어두워짐&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;zoom&quot;:true,&quot;filter&quot;:&quot;brightness(.48)&quot;}]]" />
<ConceptCards :items="[[&quot;사람이 만든 규칙&quot;,&quot;갈색을 몇 픽셀부터 반점으로 볼지 정합니다.&quot;],[&quot;사진+정답으로 학습&quot;,&quot;조건이 다른 사진과 라벨을 주고 모델의 가중치를 갱신합니다.&quot;]]" />
</LectureSlide>

<!--
규칙 기반 방식도 촬영 조건이 일정하면 유효합니다. 기준은 새 조건에서 놓침과 오알람이 얼마나 달라지는지입니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P17
concept: model-choice
title: "가장 단순한 검사 방법부터 비교합니다"
---

<LectureSlide number="P17" concept="model-choice" title="가장 단순한 검사 방법부터 비교합니다" lead="촬영 조건이 일정한지, 기존 모델이 충분한지, 새 정답을 모을 수 있는지부터 살펴봅니다." foot="후보 방법들의 차이는 처음 보는 사과로 같은 기준에서 비교합니다.">
<ConceptCards :items="[[&quot;간단한 규칙&quot;,&quot;촬영 조건이 일정하고 명확한 기준을 손으로 정할 수 있을 때&quot;],[&quot;기존 모델&quot;,&quot;새 사진으로 검증했을 때 필요한 결과를 이미 내는 경우&quot;],[&quot;추가 학습&quot;,&quot;내 결함이나 촬영 환경에서 기존 성능이 부족하고 정답 자료가 있을 때&quot;]]" />
</LectureSlide>

<!--
세 후보는 진화 단계가 아닙니다. 같은 문제에 대해 후보를 비교한 뒤 더 단순한 쪽으로 충분한지 확인합니다.

참고
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
- PyTorch, ConvNet as fixed feature extractor: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
-->

---
layout: lecture
lectureNumber: P18
concept: task-model-data
title: "이 검사에 필요한 정답을 골라봅니다"
---

<LectureSlide number="P18" concept="task-model-data" title="이 검사에 필요한 정답을 골라봅니다" lead="결함이 차지하는 면적을 픽셀 수로 재려면 어떤 정답을 붙여야 할까요?" foot="정답 형식을 정하면 모아야 할 사진과 표시할 정보도 정해집니다.">
<TaskExamples challenge />
</LectureSlide>

<!--
Box와 Mask는 대안 과제입니다. 실제 COCO는 일상 물체가 위치하는 맥락과 주석 형식을 설명하는 참고입니다. 여기의 사과 주석은 직접 만든 예시입니다.

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
-->
