<script setup>
import { exampleThreshold } from '../lesson/inspection-monitor.js'

const { tp, fn, fp, tn, value } = exampleThreshold
</script>

<template>
  <table class="confusion-table">
    <caption>같은 검증용 검사 영역 {{ tp+fn+fp+tn }}곳 · 실제 불량 {{ tp+fn }}건 / 정상 {{ fp+tn }}건 · 기준 {{ value.toFixed(2) }}</caption>
    <thead><tr><td/><th scope="col">예측 · 불량</th><th scope="col">예측 · 정상</th></tr></thead>
    <tbody>
      <tr><th scope="row">실제 · 불량</th><td><strong>{{ tp }}</strong> 찾아낸 불량 · TP</td><td class="false-result"><strong>{{ fn }}</strong> 놓친 불량 · FN</td></tr>
      <tr><th scope="row">실제 · 정상</th><td class="false-result"><strong>{{ fp }}</strong> 잘못 알린 정상 · FP</td><td><strong>{{ tn }}</strong> 정상으로 통과 · TN</td></tr>
    </tbody>
  </table>
</template>
