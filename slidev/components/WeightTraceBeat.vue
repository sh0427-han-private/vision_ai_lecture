<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const step = useLectureStep(8)
const prompts = [
  '학습과 추론 모두 입력에서 예측까지 순전파합니다. 학습에서는 정답과 비교한 뒤 계산을 거슬러 올라갑니다.',
  '순전파는 입력부터 차례로 계산해 예측을 만드는 과정입니다. 입력 2에 가중치 0.5를 곱합니다.',
  '역전파는 출력에서 입력 쪽으로 거슬러 가며 각 가중치가 손실에 미치는 영향인 기울기를 구합니다.',
  '방금 구한 기울기는 −12입니다. 같은 출발점에서 학습률을 두 배로 바꾸면 가중치는 얼마나 더 움직일까요?',
  '옵티마이저는 기울기를 이용해 값을 바꿉니다. 지금은 학습률 0.1을 쓰는 경사하강법입니다.',
  '갱신한 가중치로 다시 순전파합니다. 입력과 정답은 그대로인데 손실은 얼마나 줄었나요?',
]
const landscape = '높이는 손실 (2W + b − 4)²입니다. 편향 b를 0으로 고정하면 가중치 W가 2일 때 가장 낮습니다.'
</script>
<template><slot :step="step" :guide="prompts[step] ?? landscape" /></template>
