# Vision AI 기초강의

사진의 픽셀부터 합성곱 신경망, 학습, 독립 평가까지 사과 검사 사례로 연결하는 입문 강의입니다. 표지와 본문 55장으로 구성된 120분 과정에서 학생은 결과를 예측하고 슬라이드 안에서 입력을 바꿔 확인합니다.

[공개 강의](https://sh0427-han-private.github.io/vision_ai_lecture/) · [7개 단원과 120분 시간표](planning/LECTURE_REDESIGN_STORYBOARD.md) · [Slidev 실행 안내](slidev/README.md) · [장별 출처](slidev/SOURCES.md)

## 슬라이드에서 해볼 실습

- P05·P06·P09에서 밝기, RGB 위치, 해상도를 바꿔 픽셀을 비교합니다.
- P18에서 결함의 면적을 구할 수 있는 정답 형식을 고릅니다. P23·P27에서 결정 경계와 예측을 비교합니다.
- P30에서 픽셀 밝기를 조절해 특징 맵을 읽습니다. P32–P34에서 이동 간격, 패딩, 풀링의 영향을 확인합니다.
- P39·P41·P48에서 사진 분할, 학습 단계, 불량 임계값에 따라 결과가 달라지는 것을 확인합니다.

강사와 학생은 같은 슬라이드 링크를 사용합니다. Pages 빌드에서는 기존 Intro·Course·학습 보기 링크를 새 덱의 대응 장으로 연결합니다. 기존 HTML 소스와 검증 도구는 이전 자료의 검수 및 링크 대조에 사용합니다.

## 개발과 검증

개발 전 [AGENTS.md](AGENTS.md), [PROJECT_GUIDE.md](PROJECT_GUIDE.md), [HTML_DESIGN_RULES.md](HTML_DESIGN_RULES.md)를 확인합니다. Slidev 폴더의 `npm test`로 장 번호와 실습 계산을 검증하고, `npm run build`로 정적 덱을 만듭니다. `python scripts/verify_curriculum_overhaul.py`는 기존 HTML 소스를 검증합니다.

[강의 참고 노트](lectures/01_intro/README.md) · [이미지·그림 출처와 생성 이력](assets/SOURCES.md)

작업 브랜치와 공개 Pages의 내용은 배포 시점에 따라 다를 수 있습니다. main 병합과 공개 배포에는 사용자 승인이 필요합니다. 120분 배분은 리허설에서 실제 시간을 기록해 조정합니다.
