<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'

const step = useLectureStep(4)
</script>

<template>
  <section class="inspection-output-tabs lecture-interaction">
    <p class="example-label">{{ step < 3 ? '사과 검사 · 같은 사진으로 세 가지 질문에 답하기' : '운송장 읽기 · 글자의 위치와 내용 비교하기' }}</p>
    <slot v-if="step < 3"/>
    <ParcelOCR v-else/>
  </section>
</template>

<style scoped>
.inspection-output-tabs { display:grid; gap:9px; }
.example-label { color:var(--lecture-muted); font-size:14px; }
.inspection-output-tabs :deep(.task-panel .apple-view) { height:112px; }
.inspection-output-tabs :deep(.everyday-result) { grid-template-columns:117px 1fr; padding-block:5px; }
</style>
