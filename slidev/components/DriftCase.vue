<script setup>
import { exampleMonitoring } from '../lesson/inspection-monitor.js'
const {validation,operation,capacity} = exampleMonitoring
const rows = [['검증 예시', validation],['새 조명 · 가정', operation]]
const adjust = 6
</script>

<template>
  <div class="drift-case">
    <div class="shift-grid">
      <AppleComparisons compact :cases="[
        ['불량 사진', '놓친 불량을 확인', { mode:'mark', filter:'brightness(.48)' }],
        ['정상 사진', '잘못된 알림을 확인', { normal:true, filter:'brightness(.48)' }],
      ]" />
      <figure class="monitor-chart" data-unlabeled>
        <h2>기준은 그대로, 알림이 늘었다면?</h2>
        <svg viewBox="0 0 352 106" role="img" :aria-label="`검증과 새 조명 시나리오 모두 사진 100건. 검증은 22건 알림, 새 조명에서 가정한 수치는 31건 알림, 확인 한도는 ${capacity}건입니다.`">
          <g v-for="([label, row],i) in rows" :key="label" :transform="`translate(0 ${28+36*i})`">
            <text x="101" y="15" text-anchor="end">{{ label }}</text>
            <rect x="107" y="0" :width="row.alerts*adjust" height="19" rx="3" :fill="i ? '#a55b38' : '#397889'"/>
            <text class="bar-count" :x="102+row.alerts*adjust" y="15" text-anchor="end">{{ row.alerts }}건</text>
          </g>
          <path :d="`M${107+capacity*adjust} 21V89`" stroke="#142b47" stroke-dasharray="4 3"/>
          <text :x="107+capacity*adjust" y="16" text-anchor="middle">확인 한도 {{ capacity }}건</text>
        </svg>
        <figcaption>각 100건. 알림 수만으로 놓친 불량은 모릅니다.</figcaption>
      </figure>
    </div>
    <GroupedRetest />
  </div>
</template>

<style scoped>
.drift-case { display:grid; gap:13px }
.shift-grid { display:grid; grid-template-columns:1.2fr 1fr; align-items:center; gap:18px }
.shift-grid :deep(.comparison-photo) { height:102px }
.shift-grid :deep(.apple-comparisons figcaption) { font-size:13px }
.shift-grid :deep(.apple-comparisons h2) { font-size:15px; margin-top:5px !important }
.monitor-chart { min-width:0; border:1px solid #d1e0eb; border-radius:5px; padding:9px 11px !important; background:#f5f9fc }
.monitor-chart h2 { font-size:17px }
.monitor-chart svg { display:block; width:100%; height:105px }
.monitor-chart text { font-size:14px; fill:var(--lecture-ink); font-weight:650 }
.monitor-chart .bar-count { fill:#fff; font-weight:730 }
.monitor-chart figcaption { margin-top:0 !important; color:#394d63 }
</style>
