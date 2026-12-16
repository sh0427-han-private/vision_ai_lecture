---
layout: lecture
lectureNumber: P14
concept: task
title: "검사 질문이 달라지면 정답 형식도 달라집니다"
---

<LectureSlide number="P14" concept="task" title="검사 질문이 달라지면 정답 형식도 달라집니다" lead="같은 사과 사진이 입력입니다. 상태, 반점의 위치, 반점의 모양 중 무엇이 필요하냐에 따라 답이 달라집니다." foot="그림은 사람이 붙이는 정답과 시스템이 내보낼 답의 형식을 보여 주는 예시입니다.">
<InspectionOutputTabs>
<TaskExamples />
</InspectionOutputTabs>
</LectureSlide>

<!--
진행 3분. 사과 검사 90초: “불량인가요? 어디인가요? 몇 픽셀을 차지하나요?”에 맞춰 분류 라벨, 검출 박스, 분할 마스크를 눌러 봅니다. 아래 일상 사례도 같은 순서로 바뀝니다.
운송장 90초: 같은 그림으로 위치 찾기와 글자 읽기 결과를 번갈아 봅니다. “박스 좌표만 보고 번호를 전산에 입력할 수 있나요? 두 번째 글자는 0인가 O인가요?” 정답 문자열은 A0-17이며 OCR에 특정 방식의 모델이 필수라는 뜻은 아닙니다. 그림과 출력은 설명용 예시입니다.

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

<LectureSlide number="P15" concept="rules" title="판단 규칙은 사람이 조건을 적습니다" lead="사람이 갈색의 범위를 정하고, 컴퓨터가 반점 한 점의 RGB 값을 그 범위와 비교합니다." foot="색 범위는 예시입니다. 한 점을 후보로 남기는 규칙이지, 사과 전체의 불량을 판정하는 기준은 아닙니다.">
<BrownRule />
</LectureSlide>

<!--
사과 사진의 (x=589, y=224)에서 읽은 실제 RGB를 순서대로 확인합니다. 입력마다 같은 범위를 적용합니다. 이 예시의 범위를 갈색의 유일한 정의로 일반화하지 마세요.
-->

---
layout: lecture
lectureNumber: P16
concept: rules-image
title: "갈색을 찾는 규칙은 어두워져도 통할까요?"
---

<LectureSlide number="P16" concept="rules-image" title="갈색을 찾는 규칙은 어두워져도 통할까요?" lead="같은 반점의 밝기만 낮춰 봤습니다. 방금 정한 세 조건을 모두 만족할까요?" foot="밝기를 0.48배로 계산해 반올림한 예시입니다. 실제 조명을 바꿔 촬영한 사진은 아닙니다.">
<BrownRule compare />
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

<LectureSlide number="P17" concept="model-choice" title="가장 단순한 검사 방법부터 비교합니다" lead="촬영 조건이 일정한지, 기존 모델이 충분한지, 새 정답을 모을 수 있는지부터 살펴봅니다." foot="그림은 방법별 예시입니다. 성능은 처음 보는 같은 사과 사진으로 비교합니다.">
<InspectionOptions />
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

<LectureSlide number="P18" concept="task-model-data" title="이 검사에 필요한 정답을 골라봅니다" lead="결함이 차지하는 면적을 픽셀 수로 재려면 어떤 정답을 붙여야 할까요?" foot="마스크에서 결함 칸만 셉니다. 실제 면적(㎟)에는 촬영 배율이나 픽셀 크기 보정도 필요합니다.">
<TaskExamples challenge />
</LectureSlide>

<!--
Box와 Mask는 대안 과제입니다. 실제 COCO는 일상 물체가 위치하는 맥락과 주석 형식을 설명하는 참고입니다. 여기의 사과 주석은 직접 만든 예시입니다.

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
-->
