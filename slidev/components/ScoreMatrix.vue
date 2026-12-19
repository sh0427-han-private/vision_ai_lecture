<script setup>
import { exampleThreshold } from '../lesson/inspection-monitor.js'

const { tp, fn, fp, tn, value } = exampleThreshold
const groups = [
  { label: '불량', counts: [['tp', tp, '찾아낸 불량'], ['fn', fn, '놓친 불량']] },
  { label: '정상', counts: [['fp', fp, '잘못 알린 정상'], ['tn', tn, '정상으로 통과']] },
]
</script>

<template>
  <table class="confusion-table">
    <caption>가상 검증 자료 {{ tp + fn + fp + tn }}곳 · 기준 {{ value.toFixed(2) }} · 작은 사각형 하나가 검사 영역 한 곳입니다.</caption>
    <thead>
      <tr><th scope="col">사람이 확인한 정답</th><th scope="col">예측 · 불량 (알림)</th><th scope="col">예측 · 정상 (알림 없음)</th></tr>
    </thead>
    <tbody>
      <tr v-for="group in groups" :key="group.label">
        <th scope="row">실제 · {{ group.label }}<strong>{{ group.counts[0][1] + group.counts[1][1] }}건</strong></th>
        <td v-for="[kind, count, label] in group.counts" :key="kind" :class="{ 'false-result': kind === 'fn' || kind === 'fp' }">
          <div class="result"><strong>{{ count }}</strong> {{ label }} · {{ kind.toUpperCase() }}</div>
          <div class="marks" aria-hidden="true">
            <i v-for="i in count" :key="i" :data-outcome="kind" />
          </div>
        </td>
      </tr>
    </tbody>
    <tfoot><tr><th scope="row">예측별 합계</th><td>알림 {{ tp }} + {{ fp }} = {{ tp + fp }}건</td><td>알림 없음 {{ fn }} + {{ tn }} = {{ fn + tn }}건</td></tr></tfoot>
  </table>
</template>

<style scoped>
.confusion-table { width:100%; table-layout:fixed; border-spacing:5px; }
.confusion-table :is(th, td) { padding:7px 12px; }
.confusion-table tr > :first-child { width:22%; }
.confusion-table strong { font-size:23px; }
.result { display:flex; align-items:center; gap:9px; }
.marks { display:grid; grid-template-columns:repeat(20, 10px); gap:3px; margin:5px 0; }
.marks i { width:10px; height:10px; border-radius:2px; background:#98aebe; }
.marks [data-outcome="tp"] { background:#187866; }
.marks [data-outcome="fp"] { background:#bc763d; }
.marks [data-outcome="fn"] { border:1.5px dashed #934511; background:white; }
.confusion-table tfoot td { font-weight:700; }
.confusion-table tfoot td:first-of-type { background:#dcefe9; color:#12594e; }
</style>
