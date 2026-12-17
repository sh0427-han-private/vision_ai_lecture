<script setup>
import { exampleMonitoring } from '../lesson/inspection-monitor.js'
const {validation,operation,capacity} = exampleMonitoring
const rows = [['검증 예시', validation],['새 운영일 · 가정', operation]]
const adjust = 6
</script>

<template>
  <div class="drift-case">
    <div class="shift-grid">
      <figure class="illumination-context">
        <div><WaferInspectionGraphic crop cover defect/><b>검증 예시 조건</b></div>
        <div><WaferInspectionGraphic crop cover defect low-light/><b>조명이 달라진 예</b></div>
        <figcaption>같은 그림의 밝기를 바꾼 예입니다. 알림 변화의 원인이나 실제 성능을 측정한 것은 아닙니다.</figcaption>
      </figure>
      <figure class="monitor-chart" data-unlabeled>
        <h2>기준은 그대로, 알림이 늘었다면?</h2>
        <svg viewBox="0 0 352 106" role="img" :aria-label="`검증과 새 운영일은 각각 검사 영역 100곳. 검증은 22건 알림, 새 운영일 가정은 31건 알림, 확인 한도는 ${capacity}건입니다.`">
          <g v-for="([label, row],i) in rows" :key="label" :transform="`translate(0 ${28+36*i})`">
            <text x="101" y="15" text-anchor="end">{{ label }}</text>
            <rect x="107" y="0" :width="row.alerts*adjust" height="19" rx="3" :fill="i ? '#a55b38' : '#397889'"/>
            <text class="bar-count" :x="102+row.alerts*adjust" y="15" text-anchor="end">{{ row.alerts }}건</text>
          </g>
          <path :d="`M${107+capacity*adjust} 21V89`" stroke="#142b47" stroke-dasharray="4 3"/>
          <text :x="107+capacity*adjust" y="16" text-anchor="middle">확인 한도 {{ capacity }}건</text>
        </svg>
        <figcaption>검증은 정답 있음. 새 운영일의 실제 불량·놓침은 아직 모릅니다.</figcaption>
      </figure>
    </div>
    <div class="retest-cue">
      <b>알림 있음·알림 없음 모두에서 표본을 뽑아 정답을 확인합니다.</b>
      <span>재검증 자료는 웨이퍼 단위로 묶습니다. A1·A2는 같은 웨이퍼의 두 영역입니다.</span>
    </div>
    <GroupedRetest />
  </div>
</template>

<style scoped>
.drift-case { display:grid; gap:13px }
.shift-grid { display:grid; grid-template-columns:1.2fr 1fr; align-items:center; gap:18px }
.illumination-context { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px 8px; padding:0; }
.illumination-context div { display:grid; gap:3px; text-align:center; font-size:14px; }
.illumination-context .wafer-inspection { height:76px; background:#60798a; }
.illumination-context figcaption { grid-column:1/-1; font-size:13px; margin:0; }
.retest-cue { display:grid; gap:2px; border-left:3px solid #83a4bd; padding:3px 8px; color:#284d6a; font-size:14px; }
.monitor-chart { min-width:0; border:1px solid #d1e0eb; border-radius:5px; padding:9px 11px !important; background:#f5f9fc }
.monitor-chart h2 { font-size:17px }
.monitor-chart svg { display:block; width:100%; height:105px }
.monitor-chart text { font-size:14px; fill:var(--lecture-ink); font-weight:650 }
.monitor-chart .bar-count { fill:#fff; font-weight:730 }
.monitor-chart figcaption { margin-top:0 !important; color:#394d63 }
</style>
