# Vision AI 기초 · Slidev 덱

비전공자 대상 120분 강의입니다. 표지에서 7개 단원으로 이동하고, 본문 55장 안에서 실습을 조작합니다. 공유 주소에는 표지가 포함되므로 본문 P01은 `#/2`, P55는 `#/56`입니다.

## 열기

Node.js 22.12 이상이 필요합니다. 이 폴더에서 실행합니다.

```powershell
npm ci
npm run dev -- --bind 127.0.0.1
```

터미널에 출력된 슬라이드 주소를 엽니다. 강사와 학생이 같은 화면을 사용하며, 발표자 화면과 펜 도구는 꺼져 있습니다. `npm test`는 본문 55장 제목과 장 번호, 이전 링크 매핑, 실습 계산값을 확인합니다. `npm run build`는 `/vision_ai_lecture/slidev/`에서 사용할 `dist/`를 생성합니다.

## 합성곱 개편 검토본

[목차와 120분 시간표](../planning/LECTURE_REDESIGN_STORYBOARD.md)의 합성곱 개념·풀이·실습은 본편의 P28–P30에 있습니다. 같은 3장만 확인하려면 다음 명령을 사용합니다.

```powershell
npm run dev -- redesign-preview.md --bind 127.0.0.1
```

디자인 기준과 로컬 글꼴은 [강의 제작·수정 가이드](https://github.com/sh0427-han/design-template-library/blob/main/docs/REFERENCE_REUSE_WORKFLOW.md)를 따릅니다. 글꼴과 라이선스는 `public/redesign-fonts/`에 있습니다.

## 내용 관리

- `slides.md`가 표지와 `units/A.md`~`units/H.md`를 불러옵니다. 표지의 단원 구간과 시간은 `lesson/course.js`에 있습니다. [장별 출처](SOURCES.md)
- 현재 강의 제목은 Slidev 본문을 기준으로 합니다. 제목을 의도적으로 바꾸면 본문의 메타데이터와 화면 제목을 함께 수정하고, 검토 후 `tests/slidev-titles.json`의 해당 장을 갱신합니다. `docs/two_hour_manifest.json`과 `docs/lecture_outline.js`의 기존 HTML 제목은 이력으로 보존합니다. 장 번호와 개념 ID는 이전 주소를 유지하기 위해 바꾸지 않습니다.
- 픽셀값은 로컬 사진에서 읽고, 교육용 계산은 `lesson/calculations.js`에 둡니다. 수업에서는 P05·P18·P30·P39·P41·P48에서 결과를 예측한 뒤 학생이 직접 조작합니다.
- P35는 공식 SqueezeNet1.1 가중치와 생성 사과 사진을 사용합니다. 다시 계산하려면 CPU용 PyTorch 2.9.1, torchvision 0.24.1, Pillow, NumPy 환경에서 `python scripts/render_feature_maps.py`를 실행합니다. [입력 해시와 층별 기록](figures/apple-feature-maps.json)

## 배포와 검수

Pages 워크플로는 정적 덱을 `.pages/slidev/`에 복사한 뒤 기존 표지, Intro, Course, 학습 보기의 주소를 만듭니다. 장별 주소는 기존 ID와 Slidev 장 번호를 대조해 연결합니다. 공개 전에 기존 주소, 새 장별 주소의 새로고침, 이미지, 글꼴과 실습을 같은 하위 경로에서 확인합니다.
