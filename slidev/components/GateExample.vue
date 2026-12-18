<script setup>
import ApplePack from './ApplePack.vue'
</script>

<template>
  <div class="gate-example">
    <div>
      <h2>두 입력</h2>
      <ApplePack :x="1" :y="0" />
      <div class="inputs"><b>x₁ = 1</b><b>x₂ = 0</b></div>
    </div>
    <svg viewBox="0 0 60 32" aria-hidden="true">
      <path d="M3 16H54M44 7L54 16L44 25" />
    </svg>
    <div class="sum">
      <h2>가중합에 편향 더하기</h2>
      <strong>z = w₁x₁ + w₂x₂ + b</strong>
      <small>w₁ = w₂ = 1 · 입력이 모두 0이면 z = b = −1.2</small>
      <span>z = 1 × 1 + 1 × 0 − 1.2 = <b>−0.2</b></span>
    </div>
    <svg viewBox="0 0 60 32" aria-hidden="true">
      <path d="M3 16H54M44 7L54 16L44 25" />
    </svg>
    <div class="decision">
      <h2>0 이상이면 1, 아니면 0</h2>
      <strong>−0.2 &lt; 0</strong>
      <span>판정 <b>0</b> · 포장 제외</span>
    </div>
    <p class="neuron-brace"><strong>인공 뉴런 하나</strong> · 두 입력을 점수로 모아 한 번 판정하는 퍼셉트론</p>
  </div>
</template>

<style scoped>
.gate-example { display: grid; grid-template-columns: 180px 50px 1fr 50px 177px; gap: 14px; align-items: center; text-align: center; }
.gate-example :is(.sum, .decision) { display: grid; align-content: center; padding: 24px 10px; gap: 14px; min-height: 209px; }
.sum { background: var(--lecture-surface); }
.decision { background: #eef7f4; }
.gate-example > svg { stroke: var(--lecture-accent); stroke-width: 2.5; fill: none; }
.apple-pack { width: 100%; margin: 10px auto; }
.inputs { display: flex; justify-content: space-around; font-size: 18px; }
.gate-example strong { font-size: 26px; color: var(--lecture-accent); }
.gate-example span { font-size: 18px; }
.gate-example small { font-size: 16px; color: var(--lecture-muted); }
.gate-example .neuron-brace { grid-column: 3/-1; margin: 0; padding-top: 5px; border-top: 2px solid #5c858c; color: var(--lecture-ink); font-size: 16px; }
.gate-example .neuron-brace strong { font-size: 17px; }
</style>
