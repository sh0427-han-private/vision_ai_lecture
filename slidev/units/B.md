---
layout: lecture
lectureNumber: P14
concept: task
title: "검사 질문이 달라지면 정답 형식도 달라집니다"
clicks: 2
---

<LectureSlide number="P14" concept="task" title="검사 질문이 달라지면 정답 형식도 달라집니다" lead="같은 사진을 입력해도 질문에 따라 답이 달라집니다. 상태는 이름으로, 위치는 상자로, 모양은 픽셀로 표시합니다.">
<InspectionOutputTabs>
<TaskExamples />
</InspectionOutputTabs>
</LectureSlide>

<!--
진행 약 3분. “방금은 출하할지 물었죠. 이번엔 반점이 어디인지나 어떤 모양인지 물으면요?” 먼저 상태·위치·어느 칸까지를 짚고, 각각 분류 라벨·검출 박스·분할 마스크라고 이름 붙입니다. P13의 껍질 손상 검사에서 갈색 반점 검사로 기준을 바꿉니다. 세 과제의 가상 예측을 비교합니다. 분류는 가장 높은 점수의 이름, 검출은 반점 점수와 원본 사진 위 상자 좌표, 분할은 기준 이상인 픽셀의 마스크입니다. 실제 모델을 실행한 결과가 아닙니다. 이어서, 두 번 넘기며 앨범·로봇청소기·화상 회의를 비교합니다.
“사과 반점의 위치가 필요하면 어떤 모양의 답을 받아야 할까요?” 짧게 답을 듣고 “원하는 답을 정했으니, 먼저 사과 사진에서 후보를 찾아봅시다.”로 잇습니다.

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

<LectureSlide number="P15" concept="rules" title="판단 규칙은 사람이 조건을 적습니다" lead="한 점의 색으로 반점 후보를 고릅니다. 세 값이 모두 정해 둔 범위에 들어올까요?">
<BrownRule />
</LectureSlide>

<!--
사과 사진의 (x=589, y=224)에서 브라우저가 읽은 RGB 세 값을 화면에서 짚습니다. 허용 범위 R 60~120, G 35~90, B 10~55에 각각 들어오므로 3개가 모두 통과합니다. 이 점만 후보입니다. 입력마다 같은 범위를 적용하지만, 갈색의 유일한 정의나 사과 전체를 불량으로 정하는 기준은 아닙니다.
-->

---
layout: lecture
lectureNumber: P16
concept: rules-image
title: "갈색을 찾는 규칙은 어두워져도 통할까요?"
---

<LectureSlide number="P16" concept="rules-image" title="갈색을 찾는 규칙은 어두워져도 통할까요?" lead="같은 사진의 밝기를 0.48배로 줄여 반올림했습니다. 같은 규칙으로 반점을 찾을 수 있을까요?">
<BrownRule compare />
</LectureSlide>

<!--
같은 사진의 같은 점을 0.48배로 표시했습니다. 원본과 어두운 사진의 RGB 값을 한 채널씩 비교합니다. R과 G는 같은 기준을 통과하지 못하고 B만 통과합니다. 실제 조명을 바꿔 촬영한 것은 아닙니다. 촬영 조건이 일정하면 규칙 기반 방식도 유효합니다. 새 조건에서 놓침과 오알람이 얼마나 달라지는지 확인합니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P17
concept: model-choice
title: "가장 단순한 검사 방법부터 비교합니다"
---

<LectureSlide number="P17" concept="model-choice" title="가장 단순한 검사 방법부터 비교합니다" lead="색 규칙이 어두운 사진에서 실패했습니다. 조명을 고정할 수 있다면 무엇부터 시도할까요?">
<InspectionOptions />
</LectureSlide>

<!--
세 후보는 진화 단계가 아니고 그림도 성능 비교가 아닙니다. 먼저 P14의 출력 형식과 판정 기준을 고정한 뒤, 규칙이나 모델을 정하는 데 쓰지 않은 같은 새 사진을 후보마다 줍니다. 실패가 조명인지, 정답 부족인지 확인하고, 더 단순한 쪽으로 충족하면 새 학습을 생략할 수 있습니다.

참고
- MIT 15.773, Lecture 4 합성곱과 전이학습: https://ocw.mit.edu/courses/15-773-hands-on-deep-learning-spring-2024/resources/mit15_773_s24_lec04_pdf/
- PyTorch, ConvNet as fixed feature extractor: https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html
-->

---
layout: lecture
lectureNumber: P18
concept: task-model-data
title: "이 검사에 필요한 정답을 골라봅니다"
clicks: 2
---

<LectureSlide number="P18" concept="task-model-data" title="이 검사에 필요한 정답을 골라봅니다" lead="흠집의 넓이를 픽셀 수로 비교하려면 어떤 표시가 필요할까요? 실제 면적을 구하려면 픽셀 한 칸의 크기도 필요합니다.">
<TaskExamples challenge />
</LectureSlide>

<!--
먼저 한 번 넘겨 검출 박스 25칸을 확인한 뒤 다시 넘겨 분할 마스크의 결함 13칸을 확인합니다. 두 수를 본 뒤 “박스 25칸 중 정상은 몇 칸일까요?”라고 묻고 답을 기다립니다. 답을 들은 뒤 박스에 함께 들어간 정상 12칸을 짚습니다. 25칸과 13칸은 설명용 예시이며 실제 사과 면적은 아닙니다. Box와 Mask는 대안 과제입니다. 실제 COCO는 일상 물체가 위치하는 맥락과 주석 형식을 설명하는 참고입니다.
전환: “새 사진에서 결함 칸을 고르려면 먼저 반점 단서를 찾아야 하죠. 사과가 옆으로 움직이면 위치마다 새 규칙이 필요할까요?”

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
-->
