<script setup>
import { computed } from 'vue'

const props = defineProps({ relu: Boolean })
const px = x => 208 + 119 * x
const py = y => props.relu ? 132 - 90 * y : 207 - 14 * y
const samples = computed(() => [-1, 0, 1].map(x => {
  const u = 2 * x + 1
  return { x, u, y: props.relu ? Math.max(0, x) : 3 * u + 2 }
}))
const label = n => String(n).replace('-', '−')
</script>

<template>
  <div class="transfer-plot">
    <div>
      <template v-if="relu">
        <h2>0과 입력값 중 큰 값을 선택합니다.</h2>
        <strong>ReLU(t) = max(0, t)</strong>
      </template>
      <template v-else>
        <h2>첫 층의 결과 u를 둘째 층에 넣습니다.</h2>
        <strong>v = 3(2x + 1) + 2 = 6x + 5</strong>
      </template>
      <table>
        <thead>
          <tr v-if="relu"><th>입력 t</th><th>출력 ReLU(t)</th></tr>
          <tr v-else><th>입력 x</th><th>첫 층 u = 2x + 1</th><th>둘째 층 v = 3u + 2</th></tr>
        </thead>
        <tbody>
          <tr v-for="row in samples" :key="row.x">
            <td>{{ label(row.x) }}</td>
            <td v-if="!relu">{{ label(row.u) }}</td>
            <td>{{ row.y }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <figure>
      <svg viewBox="0 0 420 263" role="img" :aria-label="relu ? '점선은 입력을 그대로 내보내는 직선입니다. ReLU의 실선은 입력 0 왼쪽에서 높이가 0입니다.' : '입력 −1, 0, 1에서 둘째 층 출력 −1, 5, 11이 한 직선에 놓입니다.'">
        <path :d="`M48 ${py(0)}H365M208 23V242`" stroke="#788ea7" stroke-width="1.7" fill="none" />
        <text x="208" y="17">{{ relu ? '출력' : '출력 v' }}</text>
        <text x="391" :y="py(0) + 5">{{ relu ? '입력 t' : '입력 x' }}</text>
        <path v-if="relu" d="M89 222L208 132" stroke="#76889c" stroke-width="3" stroke-dasharray="6 5" />
        <polyline :points="samples.map(row => `${px(row.x)},${py(row.y)}`).join(' ')" fill="none" stroke="#117262" stroke-width="4" />
        <g v-for="{ x, y } in samples" :key="x">
          <circle :cx="px(x)" :cy="py(y)" r="6" fill="#117262" />
          <text :x="px(x) + (x === 0 ? -40 : 0)" :y="py(y) + (y < 0 ? 23 : -16)" class="value">({{ label(x) }}, {{ label(y) }})</text>
        </g>
        <text v-if="relu" x="121" y="246">점선: 음수도 그대로 출력</text>
      </svg>
    </figure>
  </div>
</template>

<style scoped>
.transfer-plot { display: grid; grid-template-columns: 1fr 1fr; gap: 25px; align-items: center; }
strong { display: block; color: var(--lecture-accent); margin: 10px 0 18px; font-size: 24px; }
table { width: 100%; margin: 0; font-size: 16px; }
table :is(td, th) { text-align: center; border-bottom: 1px solid var(--lecture-line); padding: 7px 4px; }
th { background: var(--lecture-surface); color: var(--lecture-muted); }
td:last-child, .value { color: var(--lecture-accent); fill: var(--lecture-accent); font-weight: 750; }
svg { width: 100%; font-size: 16px; fill: var(--lecture-muted); text-anchor: middle; }
</style>
