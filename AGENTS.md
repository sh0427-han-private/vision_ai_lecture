# AGENTS.md

이 Repository를 수정하는 AI coding agent는 작업 전에 아래 문서를 순서대로 읽습니다.

1. `PROJECT_GUIDE.md`
2. `HTML_DESIGN_RULES.md`
3. 수정 대상 HTML/CSS와 바로 앞뒤 슬라이드
4. 관련 asset 및 `assets/SOURCES.md`

## 강의자료 디자인 템플릿

강의자료를 새로 만들거나 개편할 때는 [Design Template Library](https://github.com/sh0427-han/design-template-library)를 참고합니다. [강의 제작·수정 가이드](https://github.com/sh0427-han/design-template-library/blob/main/docs/REFERENCE_REUSE_WORKFLOW.md)에서 시작해 학습 목표에 맞는 패턴을 고르고, 해당 HTML/CSS 원본과 브라우저 검수 기준을 확인합니다.

## Core Rules

- 대상은 Vision AI를 처음 접하는 비전공자입니다.
- 한 슬라이드에는 하나의 핵심 메시지만 둡니다.
- 긴 텍스트보다 그림, Diagram, 수치 예시를 우선합니다.
- Input → Process → Output 흐름이 시각적으로 보여야 합니다.
- 전문 용어는 직관적 설명 뒤에 소개합니다.
- 정확한 구조/관계는 HTML/SVG Diagram을 우선합니다.
- 실제 장면은 Repository 내부 이미지 asset을 우선합니다.
- 생성 이미지를 실제 실험 결과처럼 표현하지 않습니다.
- 공통 CSS는 `docs/slide.css`를 우선 재사용합니다.
- 외부 CDN을 새로 추가하지 않습니다.
- 내용이 많을 때 font를 줄이기보다 슬라이드를 나눕니다.
- 발표 화면에서 overflow, clipping, overlap을 허용하지 않습니다.
- 변경 후 사용하지 않는 CSS/JS를 정리합니다.

## Instruction Priority

충돌 시 다음 순서를 따릅니다.

1. 현재 사용자의 명시적 요청
2. `PROJECT_GUIDE.md`
3. `HTML_DESIGN_RULES.md`
4. 기존의 일관된 슬라이드 스타일
5. 과거 TODO 문서

과거 TODO가 현재 가이드와 충돌하면 TODO를 그대로 구현하지 않습니다.

## Interactive Lesson Rules

- 실습은 독립적인 Lab 페이지가 아니라 **관련 개념의 슬라이드 안에 직접 구성**합니다. 별도 iframe/목차는 만들지 않습니다.
- Kernel은 필터 종류, Gaussian σ, 잡음 조건 등 의미 있는 조작을 적용하고 행렬 Weight는 읽기 전용으로 표시합니다. Median처럼 가중합이 아닌 알고리즘을 혼동하지 않게 구분합니다.
- 학습 원리 시각화에서는 Weight 값을 사용자에게 직접 변경시키지 않습니다. 실제 Gradient Descent가 학습을 수행하도록 합니다.
- 실제 Input → Process → Output 대응을 계산으로 검증하고, 기존 HTML manifest 제목·슬라이드 수·Deep Link를 보존합니다. 현재 Slidev 제목은 별도로 `slidev/tests/slidev-titles.json`에서 검증하며, 제목 변경 절차는 `slidev/README.md`를 따릅니다.
- 구현은 docs/interactive_lessons.js, docs/interactive_lessons.css를 재사용합니다.

## Before Editing

- 최신 branch 상태를 확인합니다.
- 대상 슬라이드만 보지 말고 앞뒤 슬라이드를 확인합니다.
- 기존 asset과 class를 재사용할 수 있는지 먼저 확인합니다.
- 새로운 Figure가 필요한 경우 목적을 먼저 정의합니다.
- 수식, Tensor shape, 숫자 예시는 실제 의미를 검증합니다.
- 도식은 필요할 때 Diagram Design을 사용하되 강의의 로컬 스타일과 기존 계산을 우선합니다. 조작 전후의 값, 키보드 동작, 글꼴과 배치를 Playwright MCP 또는 기존 브라우저 검증 도구로 확인합니다.

## After Editing

반드시 다음을 확인합니다.

- HTML 구조
- CSS syntax
- asset 경로
- slide-number 순서
- viewport overflow
- text/figure overlap
- 최소 글자 가독성
- 공통 CSS 변경의 다른 페이지 영향
- GitHub Pages 배포 결과

작업 결과를 보고할 때는 변경 파일과 핵심 변경 이유를 짧게 요약합니다.
