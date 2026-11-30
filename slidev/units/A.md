---
layout: lecture
lectureNumber: P01
concept: start
title: "카메라가 잡은 결함을 어떻게 찾을까요?"
---

<LectureSlide number="P01" concept="start" title="카메라가 잡은 결함을 어떻게 찾을까요?" lead="카메라가 찍은 사과 사진에서 어디를 살펴봐야 하는지 알아보겠습니다." foot="사진 위 원은 사람이 결함 위치를 설명하려고 그린 표시입니다.">
<OpeningExample />
</LectureSlide>

<!--
스마트폰과 로봇청소기에서 AI가 무엇을 본다고 생각하는지 묻습니다. 사과 사례에서는 뒤에서 사진 한 장의 정상·불량 분류를 학습시킵니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
-->

---
layout: lecture
lectureNumber: P02
concept: ai-ml-dl-cv
title: "AI 기술로 사진의 문제를 풉니다"
---

<LectureSlide number="P02" concept="ai-ml-dl-cv" title="AI 기술로 사진의 문제를 풉니다" lead="컴퓨터 비전은 사진과 영상의 문제를 다룹니다. 머신러닝과 딥러닝은 그 문제를 푸는 데 사용할 수 있는 기술입니다." foot="딥러닝은 신경망을 사용하는 머신러닝의 한 갈래입니다.">
<ConceptCards :items="[[&quot;AI ⊃ 머신러닝 ⊃ 딥러닝&quot;,&quot;데이터로 판단 기준을 배우는 기술이 머신러닝입니다. 딥러닝은 여러 층의 신경망을 사용합니다.&quot;,&quot;기술&quot;],[&quot;컴퓨터 비전&quot;,&quot;사진 속 물체를 찾거나 움직임을 읽는 문제입니다. 전통 영상 처리와 AI 모두 활용합니다.&quot;,&quot;문제&quot;]]" />
</LectureSlide>

<!--
두 카드가 서로 다른 질문에 답한다는 점을 확인합니다. 왼쪽은 어떤 기술인가, 오른쪽은 어떤 입력과 문제인가입니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P03
concept: vision-value
title: "많은 사진에서 확인할 대상을 좁힙니다"
---

<LectureSlide number="P03" concept="vision-value" title="많은 사진에서 확인할 대상을 좁힙니다" lead="검사할 사진이 계속 쌓일 때, 먼저 의심스러운 위치를 찾으면 사람이 확인할 범위를 줄일 수 있습니다." foot="찾은 후보만큼이나 놓친 실제 결함도 중요합니다.">
<AppleComparisons :cases="[[&quot;반복 검사&quot;,&quot;같은 유형의 사과를 여러 장 촬영합니다.&quot;,{}],[&quot;후보 표시&quot;,&quot;사진에 결함으로 의심되는 위치를 표시합니다.&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;zoom&quot;:true}]]" />
<ConceptCards :items="[[&quot;여러 장 촬영&quot;,&quot;입력을 모읍니다.&quot;],[&quot;후보 제시&quot;,&quot;의심스러운 곳을 좁힙니다.&quot;],[&quot;사람 확인&quot;,&quot;결함인지 확인합니다.&quot;]]" flow />
</LectureSlide>

<!--
자동 분석을 사람의 확인을 돕는 흐름으로 설명합니다. 이 화면은 현장 성능이나 처리 시간을 측정한 결과가 아닙니다.

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P04
concept: photo-numbers
title: "사진을 한 칸씩 읽으면 숫자 배열입니다"
---

<LectureSlide number="P04" concept="photo-numbers" title="사진을 한 칸씩 읽으면 숫자 배열입니다" lead="사진의 같은 부분을 확대해 보세요. 컴퓨터는 픽셀마다 기록된 숫자를 입력으로 받습니다." foot="픽셀은 이미지에서 위치가 정해진 한 칸입니다.">
<ImageEncoding />
</LectureSlide>

<!--
사진에서 반점 근처의 칸을 먼저 가리킨 뒤 오른쪽 대응 칸을 가리킵니다. 축소된 밝기값 배열이 원본의 모든 세부를 보존하지는 않습니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P05
concept: gray
title: "픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다"
---

<LectureSlide number="P05" concept="gray" title="픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다" lead="사과 사진에서 작은 영역을 고른 뒤 밝기 조절값을 바꿔, 숫자와 명암이 함께 바뀌는지 확인하세요." foot="흑백 사진은 높이 H와 너비 W에 밝기값 하나씩을 저장합니다.">
<PixelLab />
</LectureSlide>

<!--
사진의 6×6 영역을 한 칸 옮기고 두 격자에서 같은 위치를 찾게 합니다. 밝기를 바꿀 때 255에서 잘리는 값도 짚습니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P06
concept: rgb
title: "한 픽셀에서 빨강·초록·파랑을 읽습니다"
---

<LectureSlide number="P06" concept="rgb" title="한 픽셀에서 빨강·초록·파랑을 읽습니다" lead="사과 표면과 배경에서 각각 한 점을 고르세요. 어떤 색 채널의 숫자가 가장 크게 달라질까요?" foot="8비트 RGB에서는 빨강·초록·파랑 값을 각각 0에서 255까지 기록합니다.">
<PixelLab mode="rgb" />
</LectureSlide>

<!--
다른 색의 픽셀 두 곳을 골라 세 채널의 상대값을 비교합니다. RGB 표시는 원본 픽셀 위치와 일치합니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P07
concept: hwc
title: "RGB 사진을 채널별로 펼쳐 봅니다"
---

<LectureSlide number="P07" concept="hwc" title="RGB 사진을 채널별로 펼쳐 봅니다" lead="세 색 채널의 같은 위치를 맞추면 한 픽셀의 색을 복원할 수 있습니다." foot="표현 순서는 H×W×3 또는 3×H×W일 수 있습니다. 축 순서를 먼저 확인하세요.">
<ImageEncoding mode="channels" />
</LectureSlide>

<!--
앞 장에서 고른 한 지점의 RGB가 모든 지점에 반복된다고 생각하게 합니다. 각 채널 이미지는 같은 사진을 채널별로 읽은 교육용 컬러 표현입니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
-->

---
layout: lecture
lectureNumber: P08
concept: video-frames
title: "프레임을 시간순으로 쌓으면 영상이 됩니다"
---

<LectureSlide number="P08" concept="video-frames" title="프레임을 시간순으로 쌓으면 영상이 됩니다" lead="한 시점의 영상 프레임은 이미지 한 장입니다. 프레임 번호를 따라 시간 순서를 읽습니다." foot="그림은 한 사진으로 만든 예시입니다. 디코딩한 RGB 프레임은 T×H×W×3으로 표현할 수 있습니다.">
<AppleComparisons :cases="[[&quot;프레임 1&quot;,&quot;t₁&quot;,{}],[&quot;프레임 2&quot;,&quot;t₂&quot;,{}],[&quot;프레임 3&quot;,&quot;t₃&quot;,{}],[&quot;프레임 4&quot;,&quot;t₄&quot;,{}]]" frame />
<p class="featured-stat">한 장 H×W×3  →  T장 T×H×W×3</p>
</LectureSlide>

<!--
입력 원본 한 장을 옮겨 만든 교육용 프레임 시뮬레이션입니다. 압축 파일의 내부 구조를 그린 화면은 아닙니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P09
concept: resolution
title: "해상도를 낮추면 반점을 알아볼 수 있을까요?"
---

<LectureSlide number="P09" concept="resolution" title="해상도를 낮추면 반점을 알아볼 수 있을까요?" lead="같은 위치를 같은 크기로 확대했습니다. 해상도를 바꿔 반점의 경계가 어떻게 달라지는지 비교하세요." foot="촬영에서 사라진 세부 정보는 모델에 입력되지 않습니다.">
<ResolutionLab />
</LectureSlide>

<!--
해상도를 바꿔 반점이나 경계에 남은 세부가 무엇인지 관찰합니다. 확대 보기에는 최근접 보간을 써서 픽셀 그리드를 드러냅니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P10
concept: lighting
title: "같은 반점도 조명에 따라 다르게 기록됩니다"
---

<LectureSlide number="P10" concept="lighting" title="같은 반점도 조명에 따라 다르게 기록됩니다" lead="같은 사과라도 조명을 바꾸면 표면과 배경의 밝기값이 함께 바뀝니다." foot="조명 때문에 달라진 픽셀값과 실제 결함의 변화를 구분합니다.">
<AppleComparisons :cases="[[&quot;원본&quot;,&quot;밝기 1.0×&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;zoom&quot;:true}],[&quot;어두운 예&quot;,&quot;밝기 0.48×&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;zoom&quot;:true,&quot;filter&quot;:&quot;brightness(.48)&quot;}]]" />
</LectureSlide>

<!--
같은 과일과 같은 결함 표시를 유지합니다. 발광과 카메라 응답 전체를 측정한 실험이 아니라 화면상의 변환입니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
-->

---
layout: lecture
lectureNumber: P11
concept: transform
title: "사진을 변형하면 남는 정보가 달라집니다"
---

<LectureSlide number="P11" concept="transform" title="사진을 변형하면 남는 정보가 달라집니다" lead="회전, 자르기, 가리기, 흐림을 비교해 반점의 위치와 경계 중 무엇이 달라졌는지 찾아보세요." foot="가려지거나 잘려 나간 부분은 이미지에서 확인할 수 없습니다.">
<AppleComparisons :cases="[[&quot;원본&quot;,&quot;기준 사진&quot;,{}],[&quot;회전&quot;,&quot;경계가 이동&quot;,{&quot;effect&quot;:&quot;rotate&quot;}],[&quot;크롭&quot;,&quot;보이는 영역 축소&quot;,{&quot;zoom&quot;:true}],[&quot;가림&quot;,&quot;일부 정보 소실&quot;,{&quot;effect&quot;:&quot;occlude&quot;}],[&quot;흐림&quot;,&quot;세부가 약해짐&quot;,{&quot;filter&quot;:&quot;blur(9px)&quot;}]]" />
</LectureSlide>

<!--
어떤 변화에서 정보가 약해지고 어떤 변화에서 화면 밖으로 잘리는지 물어봅니다. 가려진 정보까지 항상 복원할 수 있는 것은 아닙니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P12
concept: diversity
title: "겉모습이 달라도 같은 정답을 붙일 수 있습니다"
---

<LectureSlide number="P12" concept="diversity" title="겉모습이 달라도 같은 정답을 붙일 수 있습니다" lead="사과의 모양과 색은 달라질 수 있습니다. 검사 기준에서 중요하지 않은 차이도 데이터에 포함합니다." foot="어떤 차이를 같은 종류로 볼지는 과제를 정할 때 합의합니다.">
<AppleComparisons :cases="[[&quot;사진 A&quot;,&quot;종류 · 사과&quot;,{&quot;normal&quot;:true}],[&quot;사진 B&quot;,&quot;종류 · 사과&quot;,{&quot;mode&quot;:&quot;mark&quot;}]]" />
</LectureSlide>

<!--
학생에게 제품 종류만 묻는다면 두 답이 같은지 먼저 물은 뒤 검사 라벨과 구분합니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
-->

---
layout: lecture
lectureNumber: P13
concept: relevant-change
title: "작은 차이가 검사 결과를 바꿀 수 있습니다"
---

<LectureSlide number="P13" concept="relevant-change" title="작은 차이가 검사 결과를 바꿀 수 있습니다" lead="조명이 달라진 사진과 반점이 생긴 사진을 비교합니다. 두 변화 중 어느 쪽이 불량 정답을 바꿀까요?" foot="검사 목표가 같다면 조명 변화와 결함 변화에 다른 기준을 적용합니다.">
<AppleComparisons :cases="[[&quot;정상&quot;,&quot;지정 반점 없음&quot;,{&quot;normal&quot;:true}],[&quot;불량&quot;,&quot;지정 반점 있음&quot;,{&quot;mode&quot;:&quot;mark&quot;}],[&quot;불량&quot;,&quot;같은 반점, 더 어두운 화면&quot;,{&quot;mode&quot;:&quot;mark&quot;,&quot;filter&quot;:&quot;brightness(.48)&quot;}]]" />
</LectureSlide>

<!--
정상과 불량 사진은 서로 다른 생성 원본입니다. 오른쪽 사진에만 밝기 변환을 적용했습니다. 현장에서는 결함 정의와 합의가 필요합니다.

참고
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
-->
