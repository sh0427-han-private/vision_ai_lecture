<template>
  <section class="inspection-output-tabs lecture-interaction">
    <p class="example-label">사과 검사 · 같은 사진으로 세 가지 질문에 답하기</p>
    <slot />
  </section>
</template>

<style scoped>
.inspection-output-tabs { display:grid; gap:9px; }
.example-label { color:var(--lecture-muted); font-size:14px; }
.inspection-output-tabs :deep(.task-panel .apple-view) { height:112px; }
.inspection-output-tabs :deep(.everyday-result) { grid-template-columns:117px 1fr; padding-block:5px; }
</style>
