<script setup>
import { exampleThreshold } from '../lesson/inspection-monitor.js'
const threshold = exampleThreshold.value.toFixed(2)
</script>

<template>
  <figure class="inspection-recap-flow" data-inspection-flow>
    <div class="flow-lane learning" data-stage="training">
      <h2>학습·검증<br><small>배포 전</small></h2>
      <div class="flow-tile labeled">
        <div><WaferInspectionGraphic crop defect/><b>정답 · 불량</b></div>
        <div><WaferInspectionGraphic crop/><b>정답 · 정상</b></div>
      </div>
      <b aria-hidden="true" class="arrow">→</b>
      <div class="flow-tile bands">
        <strong>같은 웨이퍼를 한 묶음에</strong>
        <span>학습용으로 가중치 학습</span>
        <span>검증용으로 기준 선택</span>
      </div>
      <b aria-hidden="true" class="arrow">→</b>
      <div class="flow-tile coefficients">
        <strong>가중치와 기준을 고정</strong>
        <span>남겨 둔 웨이퍼로 테스트</span>
        <span class="fixed-threshold">검증에서 고른 기준 {{ threshold }}</span>
      </div>
    </div>
    <div class="flow-lane use" data-stage="inference">
      <h2>추론·확인<br><small>배포 후</small></h2>
      <div class="flow-tile new-picture">
        <WaferInspectionGraphic crop defect/>
        <div><b>새 검사 영역</b><small>정답 없이 입력</small></div>
      </div>
      <b aria-hidden="true" class="arrow">→</b>
      <div class="flow-tile score">
        <strong>점수 예시 · 0.60</strong>
        <span>고정 기준 {{ threshold }} 이상</span>
        <span class="fixed-threshold">불량 후보 알림</span>
      </div>
      <b aria-hidden="true" class="arrow">→</b>
      <div class="flow-tile monitoring" data-stage="monitoring">
        <strong>사람이 정답 확인</strong>
        <span>알림을 기록하고,</span>
        <span>알림 없는 영역도 일부 점검</span>
      </div>
    </div>
    <figcaption>위는 배포 전, 아래는 배포 후입니다. 같은 기준을 쓰더라도 라인에서 다시 놓침과 오경보를 확인합니다.</figcaption>
  </figure>
</template>

<style scoped>
.inspection-recap-flow { display:grid; gap:13px }
.flow-lane { display:grid; grid-template-columns:112px 1fr 22px 1fr 22px 1fr; align-items:stretch; gap:8px; }
.flow-lane h2 { display:grid; align-content:center; gap:3px; padding:9px 9px; background:#dfeaf8; border-radius:6px; font-size:17px; text-align:center }
.flow-lane h2 small { font-size:14px; font-weight:600 }
.flow-tile { display:grid; align-content:center; gap:6px; border-radius:5px; padding:8px 10px; background:#f2f7fc; border:1px solid #d6e5ee; font-size:14px; color:var(--lecture-muted); min-height:102px; }
.flow-tile strong { color:#163a58; font-size:17px }
.flow-tile.labeled { grid-template-columns:1fr 1fr; gap:5px; align-items:start }
.labeled > div { display:grid; gap:5px; text-align:center }
.labeled .wafer-inspection { height:62px; border-radius:3px; background:#e4ecea }
.labeled b { font-size:13px }
.use h2 { background:#ddf1e9 }
.use .flow-tile { background:#f1f8f4; border-color:#d0e6df }
.new-picture { grid-template-columns:1fr 1fr; align-items:center; }
.new-picture .wafer-inspection { height:71px; border-radius:4px; }
.new-picture small { display:block; white-space:nowrap }
.flow-lane .arrow { align-self:center; color:#527389; font-size:22px }
.fixed-threshold { width:max-content; padding:3px 6px; border-radius:3px; background:#dcebe8; color:#14554f; font-weight:720 }
.inspection-recap-flow figcaption { color:#294560; font-size:15px; }
</style>
