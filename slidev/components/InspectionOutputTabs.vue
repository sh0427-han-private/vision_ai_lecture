<template>
  <section class="inspection-output-tabs lecture-interaction">
    <p class="example-label">이번 검사에서는 갈색 반점을 불량으로 봅니다. 그림과 점수는 가상 예측입니다.</p>
    <slot />
  </section>
</template>

<style scoped>
.inspection-output-tabs { display:grid; gap:9px; }
.example-label { color:var(--lecture-muted); font-size:14px; }
.inspection-output-tabs :deep(.task-panel .apple-view) { height:112px; }
.inspection-output-tabs :deep(.everyday-result) { grid-template-columns:117px 1fr; padding-block:5px; }
</style>
