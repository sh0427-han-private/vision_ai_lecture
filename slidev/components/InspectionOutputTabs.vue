<script setup>
import { ref } from 'vue'

const example = ref('apple')
</script>

<template>
  <section class="inspection-output-tabs lecture-interaction">
    <div class="control-row" role="group" aria-label="검사 예시 바꾸기"
      @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
      <button type="button" data-output-example="apple" :aria-pressed="example === 'apple'" @click="example = 'apple'">사과 검사</button>
      <button type="button" data-output-example="parcel" :aria-pressed="example === 'parcel'" @click="example = 'parcel'">운송장 읽기 · OCR</button>
      <span>질문이 달라지면 답에 필요한 정보도 달라집니다.</span>
    </div>
    <div v-show="example === 'apple'"><slot /></div>
    <ParcelOCR v-if="example === 'parcel'"/>
  </section>
</template>

<style scoped>
.inspection-output-tabs { display:grid; gap:9px; }
.inspection-output-tabs > .control-row span { margin-left:auto; color:var(--lecture-muted); font-size:14px; }
.inspection-output-tabs :deep(.task-panel .apple-view) { height:112px; }
.inspection-output-tabs :deep(.everyday-result) { grid-template-columns:117px 1fr; padding-block:5px; }
</style>
