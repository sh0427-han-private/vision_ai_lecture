<script setup>
import { evaluate } from '../lesson/calculations.js'

const { tn, fn } = evaluate(1)
const total = tn + fn
const rows = [
  { name: '실제 정답', key: 'truth', first: `정상 ${tn}건`, last: `불량 ${fn}건` },
  { name: '전부 정상으로 예측', key: 'prediction', first: `맞춘 정상 ${tn}건`, last: `놓친 불량 ${fn}건` },
]
</script>

<template>
  <figure class="accuracy-waffle">
    <section v-for="row in rows" :key="row.key">
      <h2>{{ row.name }}</h2>
      <svg viewBox="-1 -1 873 48" role="img" :aria-label="`${row.first}, ${row.last}. 칸 하나는 검사 영역 한 곳입니다.`" :data-waffle-row="row.key">
        <rect v-for="index in total" :key="index" :x="Math.floor((index - 1) / 2) * 17.45" :y="(index - 1) % 2 * 25" width="14" height="20" rx="2"
          :class="{ defective: index > tn, missed: row.key === 'prediction' && index > tn }"
          :data-missed="row.key === 'prediction' && index > tn ? '' : undefined"/>
      </svg>
      <p><span>{{ row.first }}</span><strong>{{ row.last }}</strong></p>
    </section>
    <figcaption>칸 하나는 검사 영역 한 곳입니다. 위아래 그림의 같은 칸은 같은 영역입니다.</figcaption>
  </figure>
</template>

<style scoped>
.accuracy-waffle { display: grid; gap: 17px; }
.accuracy-waffle section { display: grid; gap: 5px; }
.accuracy-waffle svg { display: block; width: 100%; }
.accuracy-waffle rect { fill: #4d8f91; }
.accuracy-waffle .defective { fill: #cd8440; }
.accuracy-waffle .missed { fill: #fdf2e9; stroke: #a8632c; stroke-width: 2; }
.accuracy-waffle section p { display: grid; grid-template-columns: 80% 20%; font-size: 16px; }
.accuracy-waffle section strong { color: #885126; }
</style>
