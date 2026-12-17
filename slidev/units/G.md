---
layout: lecture
lectureNumber: P48
concept: threshold
title: "불량 알림 기준을 바꾸면 어떤 오류가 늘까요?"
---

<LectureSlide number="P48" concept="threshold" title="불량 알림 기준을 바꾸면 어떤 오류가 늘까요?" lead="웨이퍼 검사 영역 100곳을 확인한 가상 검증 자료입니다. 사람이 하루 25건까지 확인한다면 어떤 기준이 놓침을 줄일까요?" foot="검사 영역 100곳은 웨이퍼 100장이 아닙니다. 점수는 확률이 아니며, 검증에서 기준을 고르고 테스트에서는 바꾸지 않습니다.">
<ScoreExercise />
</LectureSlide>

<!--
앞서 사과와 금속 사진에서 본 단서를, 이번에는 가상의 웨이퍼 영역 검사에 적용합니다. 같은 검증 영역 100곳(불량 20, 정상 80)은 그대로 두고 ‘불량 알림 기준’만 바꿉니다. 웨이퍼 100장이나 실측 성능이 아닙니다. 기준 이상이면 알립니다. 0.60인 영역이 0.50과 0.70 중 언제 알림을 받는지 먼저 물어봅니다. 0.30은 알림 50건·놓침 0건, 0.50은 22건·2건, 0.70은 13건·9건입니다. 한도 25건을 넘는 후보를 먼저 빼고, 남은 후보 중 놓침이 적은 쪽을 찾습니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P49
concept: confusion
title: "정답과 예측을 네 칸으로 셉니다"
---

<LectureSlide number="P49" concept="confusion" title="정답과 예측을 네 칸으로 셉니다" lead="같은 100곳과 기준 0.50입니다. ‘실제’는 사람이 확인한 정답, ‘예측 · 불량’은 모델이 알린 영역입니다. 알림은 총 몇 건일까요?" foot="찾아낸 불량 18건과 잘못 알린 정상 4건을 합하면 알림은 22건입니다. 하루 한도 25건 안에 듭니다.">
<ScoreMatrix />
</LectureSlide>

<!--
P48과 같은 검증 100건을 기준 0.50에서 표로 본 것입니다. 행은 실제 상태, 열은 예측입니다. ‘예측 · 불량’ 열의 18건과 4건만 한 번 더해 알림 22건을 확인하고, P51의 정밀도 분모로 가져갑니다. 새 테스트를 한 결과는 아닙니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P50
concept: imbalance
title: "모두 정상이라고 해도 정확도는 80%입니다"
---

<LectureSlide number="P50" concept="imbalance" title="모두 정상이라고 해도 정확도는 80%입니다" lead="같은 100곳을 전부 정상으로 보내는 가상 검사를 비교합니다. 알림이 한 건도 없으면 좋은 검사일까요?" foot="하루 알림 25건을 넘지 않아도 불량을 모두 놓칠 수 있습니다. 정확도만으로는 판단하기 어렵습니다.">
<ScoreExercise mode="accuracy" />
</LectureSlide>

<!--
P49의 22건을 다시 세지 않습니다. 이 화면은 같은 웨이퍼 영역 100곳을 전부 정상으로 예측한 경우입니다. 아래 그림에서 실제 불량 20건을 모두 놓치는 것을 먼저 짚습니다.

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

<LectureSlide number="P51" concept="metrics" title="알림을 얼마나 믿고, 불량을 얼마나 찾았나요?" lead="찾아낸 불량 18건은 같지만 나누는 전체가 다릅니다. 정밀도는 알림 22건, 재현율은 실제 불량 20건으로 나눕니다." foot="검증에서 세 후보 중 0.50을 택합니다. 고정해 테스트하며, 운영에서도 하루 22건으로 유지된다는 보장은 없습니다.">
<ScoreExercise mode="metrics" />
</LectureSlide>

<!--
P50에서 정확도 하나로는 놓침이 보이지 않았습니다. 두 줄의 초록 칸 18개는 같은 건입니다. 알림 22건으로 나누면 정밀도 81.8%, 실제 불량 20건으로 나누면 재현율 90.0%입니다. 한 줄에는 잘못 알린 4건, 다른 줄에는 놓친 2건이 더 있어 분모가 달라집니다. 확인 한도 25건 안에서는 0.50이 0.70보다 놓침이 적습니다. 검증에서 고른 0.50을 별도 테스트에서는 고정합니다.

참고
- scikit-learn, Tuning the decision threshold: https://scikit-learn.org/stable/modules/classification_threshold.html
-->

---
layout: lecture
lectureNumber: P52
concept: iou
title: "박스 위치가 얼마나 겹치는지 계산합니다"
---

<LectureSlide number="P52" concept="iou" title="박스 위치가 얼마나 겹치는지 계산합니다" lead="지금까지는 웨이퍼 영역마다 불량 유무를 물었습니다. 같은 종류의 영역에서 불량 위치까지 그리는 별도 과제라면 무엇을 볼까요?" foot="IoU = 겹친 픽셀 ÷ 두 박스가 한 번 이상 덮은 픽셀. 두 박스를 감싼 큰 사각형의 면적은 아닙니다. 이 수치는 불량 유무를 맞힌 비율과 다릅니다.">
<IouExample />
</LectureSlide>

<!--
앞에서는 실제 불량 유무를 얼마나 잘 맞혔는지 셌고, 이제는 위치를 얼마나 맞혔는지 봅니다. 같은 형태의 웨이퍼 영역을 직접 그렸습니다. 예측 박스는 모델을 돌린 결과가 아닙니다. 오른쪽 두 작은 그림을 읽으면 클릭 없이도 교집합과 합집합을 볼 수 있습니다. 필요하면 ‘겹친 부분’과 ‘두 박스가 덮은 곳’을 바꿔 봅니다. 2,340 ÷ 5,290 ≈ 0.442입니다. 겹친 픽셀은 합집합에서 한 번만 셉니다. 두 박스가 같으면 1, 전혀 안 겹치면 0입니다. 다음 장에서 답의 종류를 먼저 정하는 검사 흐름으로 돌아갑니다.

참고
- Lin 외, Microsoft COCO, 4절 객체 주석: https://arxiv.org/abs/1405.0312
- COCO API, computeIoU: https://github.com/cocodataset/cocoapi/blob/master/PythonAPI/pycocotools/cocoeval.py
-->
