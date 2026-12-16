<script setup>
import { useId } from 'vue'
import { training } from '../lesson/calculations.js'
import { lossSnapshots } from '../lesson/teaching-visual-values.js'

const marker = useId()
const x = value => 32 + value * 84
</script>

<template>
  <figure class="loss-squares">
    <svg viewBox="0 0 872 262" role="img" aria-label="정답 4 고정. 학습 한 단계 전후의 예측, 오차 거리, 제곱 손실을 같은 척도로 비교합니다.">
      <defs>
        <marker :id="marker" markerWidth="8" markerHeight="7" refX="7" refY="3.5" orient="auto">
          <path d="M0 0 L8 3.5 L0 7 Z" fill="#52728c"/>
        </marker>
      </defs>
      <g v-for="({ weight, prediction, gap, loss }, i) in lossSnapshots" :key="weight" :transform="`translate(${i * 450} 0)`">
        <rect x="0" y="0" width="420" height="260" rx="5" class="loss-panel"/>
        <text x="20" y="29" class="caption">{{ i ? '한 단계 뒤' : '갱신 전' }} · W = {{ weight }}</text>
        <line x1="32" y1="94" x2="396" y2="94" class="axis"/>
        <line :x1="x(prediction)" y1="94" :x2="x(training.target)" y2="94" class="gap"/>
        <circle :cx="x(prediction)" cy="94" r="5.5" class="prediction"/>
        <rect :x="x(training.target) - 5" y="89" width="10" height="10" class="target"/>
        <text :x="x(prediction)" y="72" :text-anchor="i ? 'end' : 'middle'" class="prediction">예측 {{ prediction }}</text>
        <text :x="x(training.target)" y="72" :text-anchor="i ? 'start' : 'middle'" :dx="i ? 5 : 0" class="target">정답 {{ training.target }}</text>
        <text x="210" y="122" text-anchor="middle">오차의 크기 {{ gap }}</text>
        <rect x="33" :y="238 - gap * 30" :width="gap * 30" :height="gap * 30" :data-loss-area="loss" class="area"/>
        <text x="153" y="186">제곱 손실 = {{ gap }} × {{ gap }}</text>
        <text x="153" y="220" class="loss-value">{{ loss }}</text>
      </g>
      <line x1="424" y1="131" x2="446" y2="131" stroke="#52728c" stroke-width="2" :marker-end="`url(#${marker})`"/>
    </svg>
    <figcaption>정사각형 한 변을 오차의 크기에 비례하도록 그렸습니다. 넓이는 제곱 손실에 비례합니다.</figcaption>
  </figure>
</template>

<style scoped>
.loss-squares svg { width: 100%; display: block; }
.loss-squares text { fill: var(--lecture-ink); font-size: 16px; }
.loss-squares .loss-panel { fill: var(--lecture-surface); }
.loss-squares .axis { stroke: #b0c4d7; stroke-width: 2; }
.loss-squares .gap { stroke: #1b7b77; stroke-width: 3; }
.loss-squares .prediction { fill: #15599c; font-weight: 700; }
.loss-squares .target { fill: #875326; font-weight: 700; }
.loss-squares .area { fill: #94ccc4; stroke: #19776e; stroke-width: 1.5; }
.loss-squares :is(.caption,.loss-value) { font-size: 20px; font-weight: 740; }
</style>
