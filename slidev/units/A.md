---
layout: lecture
lectureNumber: P01
concept: start
title: "사진 앱은 어떻게 강아지를 찾을까요?"
---

<LectureSlide number="P01" concept="start" title="사진 앱은 어떻게 강아지를 찾을까요?" lead="인공지능(AI)은 컴퓨터가 사진 속 대상을 알아보거나 질문에 답하는 등 지능이 필요한 일을 하게 하는 기술입니다." foot="같은 문제를 푸는 접근을 비교합니다. 앞의 방법이 사라진다는 뜻은 아닙니다.">
<OpeningExample />
</LectureSlide>

<!--
“파일 이름에 강아지가 없는데 어떻게 찾았을까요?” 3초 기다립니다. 뾰족한 귀 규칙을 접힌 귀와 비교한 뒤, 사람은 무엇을 정하고 모델은 무엇을 배우는지 짚습니다. 머신러닝에는 사람이 고른 특징으로 배우는 예도 있고, 딥러닝은 머신러닝의 한 갈래입니다. 화면은 검색 앱의 실제 구현이 아니라 그림 예입니다.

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

<LectureSlide number="P02" concept="ai-ml-dl-cv" title="AI 기술로 사진의 문제를 풉니다" lead="AI는 기술의 범주, 컴퓨터 비전은 사진과 영상을 다루는 분야입니다. 모든 영상 문제에 AI가 필요한 것은 아닙니다." foot="컴퓨터 비전과 AI의 겹침을 Vision AI로 표시했습니다. 개념도이며 넓이는 비율을 뜻하지 않습니다.">
<VisionSets />
</LectureSlide>

<!--
방금 본 머신러닝과 딥러닝을 왼쪽의 포함 관계에서 짚고, 다음으로 초록 경계의 겹침을 읽습니다. DL은 여러 층의 신경망을 쓰는 ML의 한 갈래입니다. 고정 카메라에서 밝은 바닥과 어두운 부품이 잘 구분된다면 밝기 기준으로 이진화하고, 서로 붙은 픽셀을 한 덩어리로 묶어 부품 수를 셀 수 있습니다. AI가 쓰였는지는 딥러닝 사용 여부와 같은 기준이 아닙니다. 반대로 음성 인식처럼 영상과 무관한 문제에 AI를 쓸 수도 있습니다. 그림은 영역 간 관계를 이해하기 위한 개념도입니다.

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

<LectureSlide number="P03" concept="vision-value" title="많은 사진에서 확인할 대상을 좁힙니다" lead="앞에서는 이름을 찾았습니다. 사진 속 이 사과를 출하해도 될까요?" foot="후보 표시는 설명용입니다. 실제 검사는 놓친 결함과 잘못 표시한 곳을 따로 확인합니다.">
<InspectionIntroduction />
</LectureSlide>

<!--
표시 없는 사과에서 먼저 볼 곳을 묻고 3초 기다립니다. 한 번 넘겨 사람이 그린 원임을 확인합니다. 다시 넘겨 촬영→후보→사람 순으로 짚습니다. 후보는 출하 판정이 아닙니다. “컴퓨터는 이 사진에서 처음에 무엇을 받을까요?” 하고 P04로 연결합니다.

참고
- University of Michigan EECS 498/598, Lecture 1 비전 문제의 범위: https://web.eecs.umich.edu/~justincj/slides/eecs498/WI2022/598_WI2022_lecture01.pdf
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P04
concept: photo-numbers
title: "사진을 한 칸씩 읽으면 숫자 배열입니다"
clicks: 7
---

<LectureSlide number="P04" concept="photo-numbers" title="사진을 한 칸씩 읽으면 숫자 배열입니다" lead="사람은 장면을 알아봅니다. 컴퓨터는 같은 사진에서 어떤 값을 읽을까요?" foot="픽셀은 사진의 한 칸입니다. 이 사진은 한 칸에 빨강(R)·초록(G)·파랑(B) 값을 기록합니다.">
<ParkPixels />
</LectureSlide>

<!--
시연은 오른쪽 방향키·Space·덱의 다음 화살표로 진행합니다. 처음에는 사람·행동·앞뒤를 어떻게 알아봤는지 묻습니다. 같은 사진 속 달리는 사람으로 다가가 원본 160×160 영역을 확인합니다. 이 영역 전체를 숫자로 바꾼 뒤 40×40 영역으로 자동 확대될 때까지 잠깐 기다립니다. 한 픽셀의 RGB 세 값과 같은 좌표의 R·G·B 채널을 짚고, 합치면 원래 160×160으로 돌아온다고 확인합니다. 채널 평면은 장면의 깊이가 아닙니다. 같은 사진으로 분류와 탐지는 다른 질문을 한다고 설명하고, RGB 숫자에 ‘사람’이라는 이름이 적혀 있지 않음을 짚습니다. “모델이 패턴을 보기 전에, 다음은 값 하나인 흑백부터 직접 읽어봅시다.”

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P05
concept: gray
title: "픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다"
---

<LectureSlide number="P05" concept="gray" title="픽셀 밝기를 바꿔 흑백 배열을 읽어봅니다" lead="이번에는 사과 사진을 흑백으로 봅니다. 밝기를 바꾸면 같은 칸의 숫자와 명암은 어떻게 달라질까요?" foot="흑백 사진은 높이 H와 너비 W에 밝기값 하나씩을 저장합니다.">
<PixelLab />
</LectureSlide>

<!--
운영안: 밝기 예시를 한 번만 바꾸고 숫자와 같은 명암을 확인합니다.

동일 좌표의 숫자와 명암을 비교합니다. 255를 넘는 값은 255로 제한합니다.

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
운영안: 사과 표면에 표시된 기본 점의 R·G·B 값을 먼저 읽습니다. 배경 한 점을 눌러 두 위치의 숫자를 비교합니다. “어느 채널의 숫자가 가장 크게 달라졌나요?” 답을 들은 뒤 “한 칸에 값이 세 개 있네요. 이 값을 사진 전체에서 색별로 하나씩 펼쳐 봅시다.”라고 이어갑니다. P07은 축소 사진에서 같은 위치를 세 채널끼리 맞추는 예입니다. P06에서 고른 원본 좌표나 값이 그대로 전달되는 것은 아닙니다.

RGB 표시는 원본 픽셀 위치와 일치합니다.

참고
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P07
concept: hwc
title: "RGB 사진을 채널별로 펼쳐 봅니다"
---

<LectureSlide number="P07" concept="hwc" title="RGB 사진을 채널별로 펼쳐 봅니다" lead="세 색 채널의 같은 위치를 맞추면 한 픽셀의 색을 복원할 수 있습니다." foot="배열 모양은 값이 들어가는 틀입니다. 모양이 같아도 화소값이나 사진의 내용은 다를 수 있습니다.">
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

<LectureSlide number="P08" concept="video-frames" title="프레임을 시간순으로 쌓으면 영상이 됩니다" lead="한 시점에 찍힌 그림 한 장을 프레임이라고 합니다. 같은 카메라로 찍은 여러 장에서 위치를 비교해 보세요." foot="같은 크기의 RGB 프레임 H×W×3을 T장 쌓으면 T×H×W×3입니다.">
<P08Frames />
</LectureSlide>

<!--
3분 운영
- 0:00–1:10 · 첫 그림부터 공의 위치를 짚고 “마지막 사진부터 보면 어느 쪽으로 굴러갈까요?”라고 묻는다. 네 장의 원래 순서를 짚는다. 필요하면 ‘느리게 재생’으로 비교한다. 원래 촬영 간격은 0.25초, 느린 재생은 0.5초다. 동작 줄이기 환경에서는 ‘다음 프레임’으로 한 장씩 비교할 수도 있다.
- 1:10–2:15 · 한 번 넘겨 도로 영상의 입력과 결과를 본다. 오른쪽 초록은 화면 아래쪽에서 고른 밝은 무채색 픽셀, 노란 상자는 붉은 후미등 후보의 범위다. 세 장의 폭이 17→21→29px로 커지는지 짚는다. 시간별 결과는 같은 장면의 변화를 보여 주지만, 카메라와 앞차가 둘 다 움직일 수 있고 실제 거리는 모른다. 프레임 버튼은 두 화면을 같은 시각으로 바꾸는 실습이다.
- 2:15–3:00 · 같은 마지막 프레임을 역광으로 바꾼다. 차선을 더 많이 찾은 게 아니라 번진 빛까지 차선 후보로 잘못 골랐고, 후미등 후보는 나오지 않았다. 두 화면은 강의용으로 그린 RGB 프레임과 실제 픽셀 규칙의 결과다. 테슬라 FSD (Supervised)는 카메라 입력을 신경망으로 처리하고 운전자 감독이 필요한 보조 기능이다. 이 단순한 규칙은 테슬라 방식이 아니다. “움직임은 여러 장을 비교했죠. 한 장 안에 작은 반점은 얼마나 남을까요?”

참고
- Tesla, Model S Owner’s Manual, Full Self-Driving (Supervised): https://www.tesla.com/ownersmanual/models/en_us/GUID-2CB60804-9CEA-4F4B-8B04-09B991368DC5.html
- Tesla, Full Self-Driving (Supervised) 지원 안내: https://www.tesla.com/support/fsd
- Szeliski, Computer Vision: Algorithms and Applications, 2판, 영상 형성과 처리: https://link.springer.com/book/10.1007/978-3-030-34372-9
-->

---
layout: lecture
lectureNumber: P09
concept: resolution
title: "해상도를 낮추면 반점을 알아볼 수 있을까요?"
clicks: 1
---

<LectureSlide number="P09" concept="resolution" title="해상도를 낮추면 반점을 알아볼 수 있을까요?" lead="같은 위치를 같은 크기로 확대했습니다. 해상도를 바꿔 반점의 경계가 어떻게 달라지는지 비교하세요." foot="촬영에서 사라진 세부 정보는 모델에 입력되지 않습니다. 작게 줄이기 전에 필요한 반점 크기를 확인합니다.">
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

<LectureSlide number="P10" concept="lighting" title="같은 반점도 조명에 따라 다르게 기록됩니다" lead="같은 사과라도 조명을 바꾸면 표면과 배경의 밝기값이 함께 바뀝니다." foot="화면 밝기만 낮춘 예시입니다. 반점은 그대로지만 픽셀값은 달라질 수 있습니다.">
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

<LectureSlide number="P12" concept="diversity" title="겉모습이 달라도 같은 정답을 붙일 수 있습니다" lead="둘 다 사과입니다. 그런데 질문이 ‘출하해도 될까?’로 바뀌면 같은 정답일까요?" foot="‘무엇인가’와 ‘출하 가능한가’는 서로 다른 질문입니다. 정답은 검사 목적에 맞춰 붙입니다.">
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

<LectureSlide number="P13" concept="relevant-change" title="작은 차이가 검사 결과를 바꿀 수 있습니다" lead="한 장의 사과에 반사와 손상을 각각 합성했습니다. 같은 위치를 볼 때 어느 변화가 검사 결과를 바꿀까요?" foot="이 예시의 검사 기준: 껍질이 벗겨진 찍힘만 불량입니다. 실제 기준은 제품과 허용 규격에 따라 다릅니다.">
<SurfaceComparison />
</LectureSlide>

<!--
전체 사진과 점선 안 확대를 함께 봅니다. 세 그림은 하나의 사과 사진과 동일한 확대 좌표로 만들었습니다. 가운데는 빛 반사만 합성했고, 오른쪽은 껍질이 벗겨진 찍힘만 합성했습니다. 밝은 변화가 눈에 더 잘 띄어도 정상이고, 작은 곳에 생긴 손상이 판정을 바꿉니다. 어느 흠집이든 불량이라고 말하지 않습니다. 출하 규격이 달라지면 같은 사진도 다르게 분류할 수 있습니다. 다음은 출하 여부뿐 아니라 손상의 위치와 범위를 답으로 얻는 방법입니다.

참고
- Stanford CS231n, Image Classification의 조명 변화와 클래스 내 변화: https://cs231n.github.io/classification/#image-classification
- 기존 교육용 사과 PNG 위에 반사와 손상을 별개 벡터로 합성했습니다. 실제 재촬영이나 모델 예측이 아닙니다.
-->
