---
layout: lecture
lectureNumber: P48
concept: threshold
title: "불량 알림 기준을 바꾸면 어떤 오류가 늘까요?"
---

<LectureSlide number="P48" concept="threshold" title="불량 알림 기준을 바꾸면 어떤 오류가 늘까요?" lead="하루 100건을 검사하고 알림은 25건까지 확인할 수 있습니다. 이 한도 안에서 불량을 가장 적게 놓치는 기준은 무엇일까요?" foot="가상 모델의 불량 점수이며 확률이 아닙니다. 검증에서 기준을 고르고, 별도 테스트에서는 바꾸지 않습니다.">
<ScoreExercise />
</LectureSlide>

<!--
하루치로 가정한 검증용 100건(불량 20, 정상 80)입니다. P46은 정상과의 밝기 차이를, 여기서는 가상 모델의 사과 불량 점수를 봅니다. 두 점수나 기준은 서로 바꿔 쓸 수 없습니다. 점수 0.60인 사과를 예로 들어 기준을 낮추면 어떤 오류가 늘지 먼저 예측하게 합니다. 0.30은 알림 50건·놓침 0건, 0.50은 22건·2건, 0.70은 13건·9건입니다. 점수는 보정된 확률이 아닙니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P49
concept: confusion
title: "정답과 예측을 네 칸으로 셉니다"
---

<LectureSlide number="P49" concept="confusion" title="정답과 예측을 네 칸으로 셉니다" lead="기준을 0.50으로 놓고 ‘예측 · 불량’ 열을 더해 보세요. 하루에 알림을 몇 건 확인해야 할까요?" foot="찾아낸 불량 18건과 잘못 알린 정상 4건을 합하면 알림은 22건입니다. 하루 한도 25건 안에 듭니다.">
<ScoreMatrix />
</LectureSlide>

<!--
운영안: 알림 22건을 한 번 계산하고 다음 슬라이드에서도 같은 결과를 재사용합니다.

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

<LectureSlide number="P50" concept="imbalance" title="모두 정상이라고 해도 정확도는 80%입니다" lead="같은 검증 자료에서 전부 정상으로 판정해 봅시다. 알림이 하나도 없으면 좋은 검사일까요?" foot="하루 알림 25건을 넘지 않아도 불량을 모두 놓칠 수 있습니다. 정확도만으로는 판단하기 어렵습니다.">
<ScoreExercise mode="accuracy" />
</LectureSlide>

<!--
운영안: P49의 22건을 다시 세지 않습니다. 전부 정상인 반례에서 놓친 불량에 집중합니다.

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

<LectureSlide number="P51" concept="metrics" title="알림을 얼마나 믿고, 불량을 얼마나 찾았나요?" lead="정밀도는 알림 중 실제 불량의 비율이고, 재현율은 실제 불량 중 찾아낸 비율입니다." foot="검증에서 세 후보 중 0.50을 택합니다. 고정해 테스트하며, 운영에서도 하루 22건으로 유지된다는 보장은 없습니다.">
<ScoreExercise mode="metrics" />
</LectureSlide>

<!--
운영안: 이미 더한 알림 22건을 정밀도 분모로 사용합니다. 두 지표가 보는 대상만 비교합니다.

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

<LectureSlide number="P52" concept="iou" title="박스 위치가 얼마나 겹치는지 계산합니다" lead="앞의 100건은 불량 유무를 평가했습니다. 위치를 찾는 모델은 두 박스가 겹친 정도도 확인합니다." foot="IoU = 겹친 픽셀 ÷ 두 박스가 한 번 이상 덮은 픽셀. 두 박스를 감싼 큰 사각형의 면적은 아닙니다.">
<IouExample />
</LectureSlide>

<!--
사과 사진 위의 예측 박스는 교육용입니다. 교집합 45×52와 합집합 5290을 확인합니다. 위치가 완전히 같으면 1, 안 겹치면 0입니다.

참고
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
- COCO API, computeIoU: https://github.com/cocodataset/cocoapi/blob/master/PythonAPI/pycocotools/cocoeval.py
-->
