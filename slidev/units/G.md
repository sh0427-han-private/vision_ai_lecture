---
layout: lecture
lectureNumber: P48
concept: threshold
title: "불량 알림 기준을 바꾸면 어떤 오류가 늘까요?"
---

<LectureSlide number="P48" concept="threshold" title="불량 알림 기준을 바꾸면 어떤 오류가 늘까요?" lead="임계값을 낮추기 전에 놓친 불량과 잘못 울린 알림 중 어느 쪽이 늘어날지 예측하세요." foot="교육용 100건은 기준 선택용입니다. 테스트에서는 같은 기준을 고정합니다.">
<ScoreExercise />
</LectureSlide>

<!--
먼저 한 사과 점수 0.60을 비교하고, 실제 정상·불량 100건의 오분류를 확인합니다. 기준을 높여 놓치는 불량이 늘어나는지 묻습니다. 점수는 보정된 확률이 아닙니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P49
concept: confusion
title: "정답과 예측을 네 칸으로 셉니다"
---

<LectureSlide number="P49" concept="confusion" title="정답과 예측을 네 칸으로 셉니다" lead="세로의 실제 정답과 가로의 모델 예측을 교차해, 놓친 불량과 잘못 알린 정상을 찾습니다." foot="이 표는 앞 실습과 같은 100건을 기준 0.50에서 읽은 결과입니다.">
<ScoreMatrix />
</LectureSlide>

<!--
가로와 세로를 먼저 손으로 가리킵니다. 내 강의 기준에서 양성은 불량입니다. 이 표는 최종 테스트 성능이 아닙니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P50
concept: imbalance
title: "모두 정상이라고 해도 정확도는 80%입니다"
---

<LectureSlide number="P50" concept="imbalance" title="모두 정상이라고 해도 정확도는 80%입니다" lead="정상 80건과 불량 20건에서 모든 사진을 정상으로 보내면, 무엇을 맞추고 무엇을 놓칠까요?" foot="정확도와 함께 실제 불량을 몇 개 찾았는지 확인해야 합니다.">
<ScoreExercise mode="accuracy" />
</LectureSlide>

<!--
정상 비율이 높은 검사에서 분모가 무엇인지 짚습니다. 놓쳤을 때의 비용을 문제 정의 단계에서 합의해야 한다고 연결합니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P51
concept: metrics
title: "알림을 얼마나 믿고, 불량을 얼마나 찾았나요?"
---

<LectureSlide number="P51" concept="metrics" title="알림을 얼마나 믿고, 불량을 얼마나 찾았나요?" lead="정밀도는 알림 중 실제 불량의 비율, 재현율은 실제 불량 중 찾아낸 비율입니다." foot="기준 0.50에서 두 비율의 분모는 각각 22건과 20건입니다.">
<ScoreExercise mode="metrics" />
</LectureSlide>

<!--
정밀도는 불량이라고 알린 22건, 재현율은 실제 불량 20건이 분모입니다. 검증에서 고른 기준은 별도 테스트에서 바꾸지 않습니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P52
concept: iou
title: "박스 위치가 얼마나 겹치는지 계산합니다"
---

<LectureSlide number="P52" concept="iou" title="박스 위치가 얼마나 겹치는지 계산합니다" lead="정답과 예측 박스의 교집합을 두 박스가 덮는 전체 영역으로 나눕니다." foot="겹침 비율(Intersection over Union, IoU)은 위치를 평가하는 지표입니다.">
<IouExample />
</LectureSlide>

<!--
사과 사진 위의 예측 박스는 교육용입니다. 교집합 45×52와 합집합 5290을 확인합니다. 위치가 완전히 같으면 1, 안 겹치면 0입니다.

참고
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
- COCO API, computeIoU: https://github.com/cocodataset/cocoapi/blob/master/PythonAPI/pycocotools/cocoeval.py
-->
