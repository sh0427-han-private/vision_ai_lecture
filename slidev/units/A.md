---
layout: lecture
lectureNumber: P01
concept: start
title: "사진 앱은 어떻게 강아지를 찾을까요?"
clicks: 1
---

<LectureSlide number="P01" concept="start" title="사진 앱은 어떻게 강아지를 찾을까요?" lead="강아지를 골라 보세요. ‘귀가 뾰족하면 강아지’라는 규칙도 여러분과 같은 사진을 고를까요?">
<OpeningExample />
</LectureSlide>

<!--
“강아지는 A, B, C 중 어디에 있나요? 귀가 뾰족한 사진을 고르라고 하면요?” 3초 기다린 뒤 한 번 넘깁니다. 뾰족한 귀 규칙이 강아지를 놓치고 고양이를 잘못 고르는 두 오류를 짚은 뒤, 사람은 무엇을 정하고 모델은 무엇을 배우는지 짚습니다. 머신러닝에는 사람이 고른 특징으로 배우는 예도 있고, 딥러닝은 머신러닝의 한 갈래입니다. 화면은 검색 앱의 실제 구현이 아니라 그림 예입니다.

참고
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
-->

---
layout: lecture
lectureNumber: P02
concept: ai-ml-dl-cv
title: "AI 기술로 사진의 문제를 풉니다"
clicks: 2
---

<LessonSteps :at="2" v-slot="{ step }">
<LectureSlide number="P02" concept="ai-ml-dl-cv" title="AI 기술로 사진의 문제를 풉니다" :lead="['공원에서 달리는 친구를 찍고 싶습니다. 카메라가 ‘사람이 있다’는 것만 알면 초점을 맞출 수 있을까요?', '사진을 찾을 때는 사람이 있는지만 알면 됩니다. 달리는 친구에게 초점을 맞추려면 그 사람이 어디에 있는지도 알아야 합니다.', 'Vision AI는 인공지능으로 사진과 영상에서 대상이나 위치, 행동 등을 알아내는 기술입니다. 그림의 넓이는 비율을 뜻하지 않습니다.'][step]">
<ParkQuestion v-if="step !== 2" :reveal="step === 1" />
<template v-else>
<VisionSets />
</template>
</LectureSlide>
</LessonSteps>

<!--
“이번에는 휴대폰으로 달리는 친구를 찍어 봅시다. 사람이 두 명인데 카메라는 어디에 초점을 맞춰야 하죠?” 먼저 화면에서 한 곳을 짚게 한 뒤 한 번 넘깁니다. 노란 틀은 설명용으로 표시한 위치이며 실제 카메라의 검출 결과가 아닙니다. 파란 옷을 입은 사람의 자세와 옆 사람의 자전거가 어떻게 다른지 물어봅니다. 한 번 더 넘겨 방금 본 머신러닝과 딥러닝을 왼쪽의 포함 관계에서 짚고, 다음으로 초록 경계의 겹침을 읽습니다. DL은 여러 층의 신경망을 쓰는 ML의 한 갈래입니다. 고정 카메라에서 밝은 바닥과 어두운 부품이 잘 구분된다면 밝기 기준으로 이진화하고, 서로 붙은 픽셀을 한 덩어리로 묶어 부품 수를 셀 수 있습니다. AI가 쓰였는지는 딥러닝 사용 여부와 같은 기준이 아닙니다. 반대로 음성 인식처럼 영상과 무관한 문제에 AI를 쓸 수도 있습니다. 그림은 영역 간 관계를 이해하기 위한 개념도입니다.

참고
- MIT 6.S191, Lecture 1 Intro to Deep Learning: https://introtodeeplearning.com/#schedule
- MIT 6.S191, Lecture 3 Deep Computer Vision: https://introtodeeplearning.com/#schedule
-->

---
layout: lecture
lectureNumber: P03
concept: vision-value
title: "많은 사진에서 확인할 대상을 좁힙니다"
clicks: 2
---

<LessonSteps :at="2" v-slot="{ step }">
<LectureSlide number="P03" concept="vision-value" title="많은 사진에서 확인할 대상을 좁힙니다" :lead="['카메라가 달리는 사람의 위치를 찾았듯이, 사과를 검사할 때는 표면의 어디를 먼저 살펴볼까요?', '반점을 찾았습니다. 사과가 수천 개씩 지나간다면 사람이 확인할 곳을 어떻게 좁힐 수 있을까요?', '사람은 사진에서 검사할 곳을 바로 짚었습니다. 컴퓨터가 처음 받는 사진에도 그 위치와 의미가 적혀 있을까요?'][step]">
<InspectionIntroduction />
</LectureSlide>
</LessonSteps>

<!--
표시 없는 사과에서 먼저 볼 곳을 묻고 3초 기다립니다. 한 번 넘겨 사람이 그린 원임을 확인합니다. 다시 넘겨 촬영→후보→사람 순으로 짚습니다. 후보는 출하 판정이 아닙니다. “방금 우리 눈에는 사과의 반점도, 공원에서 달리는 사람도 금방 보였죠. 컴퓨터가 처음 받은 숫자에도 그런 뜻이 들어 있을까요?” 하고 같은 공원 사진으로 돌아갑니다.

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P04
concept: photo-numbers
title: "사진을 한 칸씩 읽으면 숫자 배열입니다"
clicks: 5
---

<LectureSlide number="P04" concept="photo-numbers" title="사진을 한 칸씩 읽으면 숫자 배열입니다">
<ParkPixels />
</LectureSlide>

<!--
시연은 오른쪽 방향키·Space·덱의 다음 화살표로 진행합니다. 먼저 공원 사진에서 사람, 자전거, 행동, 나무의 앞뒤 관계를 찾아 말해 보게 합니다. 한 장에서 우리는 여러 의미를 짐작합니다. 무엇이든 확실히 알 수 있다는 뜻은 아닙니다. 같은 사진 속 달리는 사람으로 다가가 원본 160×160 영역을 확인합니다. 이 영역 전체를 숫자로 바꾼 뒤 40×40 영역으로 자동 확대될 때까지 잠깐 기다립니다. 한 픽셀의 RGB 세 값과 같은 좌표의 R·G·B 채널을 짚고, 합치면 원래 160×160으로 돌아온다고 확인합니다. 픽셀은 사진의 한 칸이고, 펼친 채널은 장면의 깊이가 아닙니다. 밝기 100%는 원본 색입니다. “이 숫자에 ‘달린다’는 말은 없습니다. 그런데도 우리는 다리와 팔의 자세를 함께 보고 달리는 중이라고 짐작합니다. 파란 옷을 알아보는 규칙만 쓰면 파란 옷을 입고 서 있는 사람은 어떻게 될까요? 같은 사람이 빨간 옷을 입고 뛰면요?” 잠깐 기다립니다. “모습이 달라져도 같은 행동을 찾고, 비슷해 보여도 다른 행동을 구별하려면 숫자에서 어떤 단서를 배워야 할까요? 이것이 Vision AI가 연구하는 문제입니다.” 다음은 한 칸에 밝기값 하나만 담긴 흑백 사진부터 직접 읽어 봅니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P05
concept: gray
title: "픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다"
---

<LectureSlide number="P05" concept="gray" title="픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다" lead="숫자에서 모양을 읽는 첫걸음으로 사과 사진의 색을 빼 봅시다. 한 칸에 밝기 하나만 남기면 검정은 0, 흰색은 255입니다.">
<PixelLab />
</LectureSlide>

<!--
운영안: 밝기 예시를 한 번만 바꾸고 숫자와 같은 명암을 확인합니다.

두 표에서 위치가 같은 칸을 찾아 같은 값임을 확인합니다. 48×32로 줄인 사진의 RGB에서 계산한 8비트 흑백 영상입니다. 조절하는 것은 이미 촬영한 픽셀 밝기이며, 카메라 노출 설정이나 조명 자체를 바꾸는 실험이 아닙니다. 255를 넘는 값은 255에 붙습니다. “원래 색도 남기려면 한 칸에 숫자가 더 필요할까요?” 하고 P06으로 갑니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P06
concept: rgb
title: "한 픽셀에서 빨강·초록·파랑을 읽습니다"
---

<LectureSlide number="P06" concept="rgb" title="한 픽셀에서 빨강·초록·파랑을 읽습니다" lead="빨강·초록·파랑은 각각 0~255로 표시합니다. 사과 A와 배경 B에서 가장 큰 차이를 보이는 색은 무엇일까요?">
<PixelLab mode="rgb" />
</LectureSlide>

<!--
운영안: 화면을 조작하지 않아도 사과 표면 A와 배경 B를 나란히 읽을 수 있습니다. 초기 점에서는 파랑의 차이가 가장 큽니다. A 안에서는 R이 G·B보다 높지만, 더 밝은 회색 B의 R은 A의 R보다 높습니다. “R 하나만 높으면 붉은 표면”이라는 기준은 이 두 점도 나누지 못합니다. 원한다면 A만 한 번 옮겨 이 값을 비교합니다. “이번에는 한 점의 세 값을 사진 전체에서 색별로 펼쳐 봅시다.” P07은 축소 사진이라 P06 원본 좌표나 값이 그대로 전달되지 않습니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P07
concept: hwc
title: "RGB 사진을 채널별로 펼쳐 봅니다"
---

<LectureSlide number="P07" concept="hwc" title="RGB 사진을 채널별로 펼쳐 봅니다" lead="세 채널의 같은 위치에서 숫자를 하나씩 읽으면 사진 속 한 점의 색이 됩니다.">
<ImageEncoding />
</LectureSlide>

<!--
운영안: 같은 좌표 한 번만 짚고 다음 영상 사례로 진행합니다.

각 위치에 R·G·B 세 값이 있는 구조가 모든 픽셀에 반복됩니다. 각 채널 이미지는 같은 사진을 채널별로 읽은 교육용 컬러 표현입니다.

세 채널은 같은 128×192 축소 RGB 사진에서 꺼냅니다. x는 왼쪽, y는 위쪽부터 0으로 셉니다. 배열 축은 예를 들어 H×W×3 또는 3×H×W 순서일 수 있습니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
- Stanford CS231n, Conv Layer 및 Pooling Layer: https://cs231n.github.io/convolutional-networks/
-->

---
layout: lecture
lectureNumber: P08
concept: video-frames
title: "프레임을 시간순으로 쌓으면 영상이 됩니다"
clicks: 2
---

<LectureSlide number="P08" concept="video-frames" title="프레임을 시간순으로 쌓으면 영상이 됩니다" lead="설비에서 순간적으로 떨어지는 물방울을 놓치지 않으려면 얼마나 자주 찍어야 할까요?">
<P08Frames />
</LectureSlide>

<!--
3분 운영
- 0:00–0:50 · 고정된 노즐 아래에서 검사 대상이 움직이는 그림을 보여 줍니다. 0–1초 사이 0, 250, 500, 750 ms에 찍은 네 장을 초기 그림과 비교합니다. 이 예는 4 FPS입니다. FPS는 재생 속도가 아니라 카메라가 1초에 기록하는 프레임 수입니다.
- 0:50–2:10 · 같은 모의 설비의 2.4초를 15 FPS와 60 FPS로 비교합니다. 하나의 60 FPS 원본에서 15 FPS는 4틱마다, 60 FPS는 매 틱을 씁니다. 1,212–1,245 ms에 액적이 보이도록 만든 예입니다. 15 FPS의 1,200 ms와 1,266.7 ms 사이를 건너뛰고, 60 FPS는 1,216.7 ms와 1,233.3 ms에 찍습니다. ‘두 영상 함께 재생’을 눌러 공통 시계가 같은데 검사 대상 움직임이 얼마나 다르게 보이는지 봅니다. ⅓ 배속으로 약 7초가 걸립니다. ‘액적 순간 보기’는 두 카메라를 같은 시각에 멈춰 비교합니다. 60 FPS도 촬영 시점·노출에 따라 짧은 변화를 놓칠 수 있습니다.
- 2:10–3:00 · 한 번 더 넘겨 흠집 크기는 공간 해상도, 짧은 이벤트는 FPS와 연결합니다. 같은 24×24 그림을 6×6으로 만들 때 4×4 칸을 평균했습니다. FPS가 바뀌어도 영상 크기는 같은 예입니다. 필요한 결함 크기와 지속 시간을 먼저 정하고, 조명·초점·노출을 봅니다. “그럼 같은 시각의 사진 한 장에서 해상도만 바꿔 보면 어떤 차이가 날까요?” 하고 P09로 넘깁니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P09
concept: resolution
title: "해상도를 낮추면 반점을 알아볼 수 있을까요?"
clicks: 1
---

<LectureSlide number="P09" concept="resolution" title="해상도를 낮추면 반점을 알아볼 수 있을까요?" lead="같은 사진의 같은 부분입니다. 해상도를 낮춘 뒤 확대하면 반점의 경계가 다시 선명해질까요?">
<ResolutionLab />
</LectureSlide>

<!--
다음 화살표로 160×90과 640×360에서 동일한 상자 안을 비교합니다. 사진에서 차지하는 상자 크기 비율과 화면의 확대 크기는 같지만, 가로 방향 원본 샘플은 24칸과 96칸입니다. 확대는 최근접 보간을 써서 찍힌 칸을 그대로 드러냅니다. 실제 센서를 바꾼 실험은 아닙니다. 설비에서는 요구 결함 크기와 시야를 먼저 정하고, 결함에 실제로 몇 픽셀이 놓이는지 초점·흐림도 함께 확인합니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P10
concept: lighting
title: "같은 반점도 조명에 따라 다르게 기록됩니다"
---

<LectureSlide number="P10" concept="lighting" title="같은 반점도 조명에 따라 다르게 기록됩니다" lead="노란 원은 같은 지점입니다. 흠집이 없어도 조명 변화나 센서 잡음(노이즈)으로 픽셀 값이 달라집니다.">
<SpotNoise />
</LectureSlide>

<!--
원본 좌표 (589, 224)를 세 그림의 가운데에 맞췄습니다. 둘째 그림은 일괄 밝기 변환, 셋째는 각 픽셀의 세 채널에 같은 임의 밝기 변화를 더한 모사입니다. 실제 센서 데이터가 아닙니다. 노이즈가 생긴 위치와 크기가 실제 작은 흠집과 비슷하면 한 점만으로 구분하기 어렵습니다.
같은 과일과 같은 반점을 같은 위치에서 봅니다. 이 예시는 저장된 영상에 적용한 화면상 밝기 변환이지, 센서 응답이나 조명 각도를 실측한 실험이 아닙니다. 실제 검사에서는 조명 방향·반사·노출로 같은 표면의 모습이 달라질 수 있어 먼저 촬영 조건을 점검합니다. “같은 점의 색이 이렇게 달라졌는데, 사진 전체를 보면 여전히 무엇인지 알 수 있을까요?” 하고 P11로 이어갑니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
- Geirhos 외, Shortcut learning in deep neural networks: https://www.nature.com/articles/s42256-020-00257-z
-->

---
layout: lecture
lectureNumber: P11
concept: transform
title: "사진을 변형하면 남는 정보가 달라집니다"
clicks: 1
---

<LessonSteps :at="1" v-slot="{ step }">
<LectureSlide number="P11" concept="transform" title="사진을 변형하면 남는 정보가 달라집니다" :lead="step ? '사과인 줄 알아도 반점까지 보일까요? 가려진 곳의 상태를 확인하려면 다른 각도에서 다시 찍어야 합니다.' : '일부가 가려져도 어떻게 사과인 줄 알았나요? 우리는 윤곽과 꼭지를 봅니다. AI는 여러 사진에서 공통된 특징을 배웁니다.'">
<AppleIdentity v-if="!step" />
<AppleComparisons v-else :cases="[[&quot;원본&quot;,&quot;기준 사진&quot;,{}],[&quot;회전&quot;,&quot;반점이 다른 자리로&quot;,{&quot;effect&quot;:&quot;rotate&quot;}],[&quot;자르기&quot;,&quot;확대해 본 범위만 남음&quot;,{&quot;zoom&quot;:true}],[&quot;가림&quot;,&quot;가린 곳은 안 보임&quot;,{&quot;effect&quot;:&quot;occlude&quot;}],[&quot;흐림&quot;,&quot;경계가 흐려짐&quot;,{&quot;filter&quot;:&quot;blur(9px)&quot;}]]" />
</LectureSlide>
</LessonSteps>

<!--
세 사진이 무엇인지 먼저 묻습니다. “같은 사과라고 생각한 단서는 무엇인가요?” 노란 원은 P10과 같은 좌표입니다. 어둡게 하면 여러 픽셀 값이 함께 작아지고, 가림판이 놓인 자리는 판의 색으로 바뀝니다. 픽셀 값이 똑같아야만 사과라고 하면 같은 사과도 놓칩니다. 여러 사진에서 윤곽이나 꼭지처럼 반복되는 특징을 배운 모델은 이런 변화에도 사과를 알아볼 수 있습니다. 그림은 입력을 비교한 것이며 모델을 실행한 결과가 아닙니다.
한 번 넘기며 “사과인 건 알겠는데 가려진 반점도 정상이라고 할 수 있나요?”라고 묻습니다. 한 장의 사진을 가공한 예입니다. 돌아간 반점은 위치가 달라져도 남습니다. 자르기는 범위 바깥을 버리고, 가림은 앞 물체에 가려 입력에 근거가 없으며, 흐림은 밝기 변화 경계가 약하게 남은 경우입니다. 설비에서는 검사 범위를 먼저 확인하고 필요한 때는 다른 촬영 각도나 초점·노출·조명을 점검합니다. “사진 모습이 바뀌어도 같은 답을 붙일 때가 있을까요?” 하고 P12로 갑니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P12
concept: diversity
title: "겉모습이 달라도 같은 정답을 붙일 수 있습니다"
---

<LectureSlide number="P12" concept="diversity" title="겉모습이 달라도 같은 정답을 붙일 수 있습니다" lead="종류를 물으면 둘 다 사과입니다. 표시한 갈색 반점이 있으면 출하를 보류하는 검사라면 어떨까요?">
<AppleComparisons :cases="[[&quot;사진 A&quot;,&quot;사과 · 출하 가능&quot;,{&quot;normal&quot;:true}],[&quot;사진 B&quot;,&quot;사과 · 출하 보류&quot;,{&quot;mode&quot;:&quot;mark&quot;}]]" />
</LectureSlide>

<!--
먼저 제품 이름만 묻고 둘 다 사과임을 확인합니다. 사진 B의 표시만 보고 출하 불가로 단정하지 않습니다. 사과라는 종류와 출하 기준은 별개입니다. “어떤 변화만 불량으로 보기로 했나요?” 하고 다음 장의 규칙에 연결합니다.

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

<LectureSlide number="P13" concept="relevant-change" title="작은 차이가 검사 결과를 바꿀 수 있습니다" lead="껍질 손상을 검사합니다. 합성한 반사와 찍힘은 둘 다 밝아 보입니다. 확대했을 때 껍질이 벗겨진 곳은 어디인가요?">
<SurfaceComparison />
</LectureSlide>

<!--
전체 사진과 점선 안 확대를 함께 봅니다. 세 그림은 하나의 사과 사진과 동일한 확대 좌표로 만들었습니다. 가운데는 빛 반사만 합성했고, 오른쪽은 껍질이 벗겨진 찍힘만 합성했습니다. 이 규격에서는 밝은 반사는 정상이고, 덜 눈에 띄는 손상이 판정을 바꿉니다. 모든 흔적이 불량인 것은 아닙니다. 설비 검사에서도 허용 여부는 표면 변화의 종류·위치·범위에 대한 합의가 먼저이며, 이 사진은 실제 설비 판정은 아닙니다. 다음에는 갈색 반점 검사를 예로 들어 상태·위치·범위에 따라 답이 어떻게 달라지는지 봅니다.

참고
- Stanford CS231n, Image Classification의 조명 변화와 클래스 내 변화: https://cs231n.github.io/classification/#image-classification
- 기존 교육용 사과 PNG 위에 반사와 손상을 별개 벡터로 합성했습니다. 실제 재촬영이나 모델 예측이 아닙니다.
-->
