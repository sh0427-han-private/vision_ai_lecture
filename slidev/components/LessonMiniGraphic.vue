<script setup>
import { useId } from 'vue'
import { apple } from '../lesson/assets.js'
import { correlate, convolutionInput, edgeKernel } from '../lesson/calculations.js'
import { lossSnapshots } from '../lesson/teaching-visual-values.js'
import { exampleThreshold } from '../lesson/inspection-monitor.js'

defineProps({ topic: { type: String, required: true } })
const marker = useId()
const response = correlate(convolutionInput, edgeKernel).flat()
const counts = exampleThreshold
const labels = {
  input: '사과 반점 중심의 3×3 RGB 색을 보여 줍니다.',
  features: '같은 커널을 옮겨 계산한 결과를 다른 칸에 기록합니다.',
  training: '학습 한 단계 전 가중치 0.5와 다음 가중치 1.7을 비교합니다.',
  evaluation: `교육용 평가표에서 실제 불량이지만 정상으로 예측한 ${counts.fn}건을 강조합니다.`,
}
</script>

<template>
  <svg class="lesson-mini" viewBox="0 0 180 112" role="img" :aria-label="labels[topic]">
    <defs>
      <marker :id="marker" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#357386"/></marker>
    </defs>
    <template v-if="topic === 'input'">
      <image :href="apple" x="0" y="7" width="105" height="86" preserveAspectRatio="xMidYMid slice"/>
      <circle cx="67.1" cy="37.1" r="7" fill="none" stroke="#ffdf89" stroke-width="2.5"/>
      <line x1="109" y1="48" x2="125" y2="48" stroke="#357386" stroke-width="2" :marker-end="`url(#${marker})`"/>
      <rect v-for="(color,i) in ['#5b3824','#51311c','#522f1b','#55351e','#583a20','#58391d','#5b3b22','#5b3c1f','#624326']" :key="i"
        :x="132 + i % 3 * 15" :y="21 + Math.floor(i / 3) * 15" width="14" height="14" :fill="color"/>
      <text x="154" y="89">RGB</text>
    </template>
    <template v-else-if="topic === 'features'">
      <g v-for="(v, i) in edgeKernel.flat()" :key="i">
        <rect :x="5 + i % 3 * 18" :y="14 + Math.floor(i / 3) * 18" width="17" height="17" :fill="v < 0 ? '#d8a981' : v > 0 ? '#a0c8e9' : '#f0f5f9'"/>
        <text :x="13.5 + i % 3 * 18" :y="27 + Math.floor(i / 3) * 18">{{ v }}</text>
      </g>
      <line x1="67" y1="40" x2="100" y2="40" stroke="#357386" stroke-width="2" :marker-end="`url(#${marker})`"/>
      <g v-for="(v, i) in response" :key="i">
        <rect :x="111 + i % 3 * 22" :y="8 + Math.floor(i / 3) * 22" width="21" height="21" :fill="v < 0 ? '#e7bd9a' : '#a8d4c5'"/>
        <text :x="121.5 + i % 3 * 22" :y="23 + Math.floor(i / 3) * 22">{{ v }}</text>
      </g>
      <text x="31" y="92">커널</text><text x="144" y="92">특징 맵</text>
    </template>
    <template v-else-if="topic === 'training'">
      <line x1="12" y1="83" x2="170" y2="83" stroke="#b4c9da" stroke-width="2"/>
      <rect v-for="({weight},i) in lossSnapshots" :key="weight" :x="29 + 90 * i" :y="83 - weight * 32" width="24" :height="weight * 32" :fill="i ? '#71b5a1' : '#9bbedc'"/>
      <text x="41" y="61">0.5</text><text x="131" y="23">1.7</text>
      <line x1="62" y1="56" x2="104" y2="56" stroke="#357386" stroke-width="2" :marker-end="`url(#${marker})`"/>
      <text x="90" y="104">가중치 W</text>
    </template>
    <template v-else>
      <text x="106" y="16">모델 예측</text>
      <text x="18" y="66">정답</text>
      <g v-for="(value,i) in [counts.tp, counts.fn, counts.fp, counts.tn]" :key="i">
        <rect :x="40 + i % 2 * 63" :y="25 + Math.floor(i/2) * 31" width="62" height="30" :fill="i===1 ? '#eed2b4' : '#dbeaf2'"/>
        <text :x="71 + i % 2 * 63" :y="45 + Math.floor(i/2) * 31">{{ value }}</text>
      </g>
      <text x="134" y="106">놓침 {{ counts.fn }}건</text>
    </template>
  </svg>
</template>

<style scoped>
.lesson-mini { width: 100%; display: block; }
.lesson-mini text { text-anchor: middle; font-size: 13px; font-weight: 650; fill: var(--lecture-ink); }
</style>
