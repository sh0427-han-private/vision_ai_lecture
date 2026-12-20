<script setup>
import { useLectureChoice, useLectureStep } from '../lesson/useLectureStep.js'
import { computed, ref, watch } from 'vue'
import { gateExercise, xorPlot } from '../lesson/calculations.js'
import ApplePack from './ApplePack.vue'

const props = defineProps({ kind: { type: String, required: true }, interactive: Boolean })
const xor = props.kind === 'xor'
const controls = ref({})
const nonlinear = useLectureChoice([false, true])
if (props.interactive && !xor) {
  watch(useLectureStep(1), step => {
    controls.value = step ? { weight: 1.2 } : {}
  }, { immediate: true })
}
const gate = computed(() => gateExercise(props.kind, { ...controls.value, nonlinear: nonlinear.value }))
const correct = computed(() => gate.value.rows.filter(row => row.prediction === row.target).length)
const signed = (value, decimals) => value.toFixed(decimals).replace('-', '−')
const color = x => x ? '초록' : '빨강'

// Clip each line in input coordinates so labels and marks never depend on SVG clip IDs.
const xorLab = xor && props.interactive
const min = xorLab ? -0.42 : -0.3
const max = xorLab ? 1.42 : 1.5
const tickLeft = xorLab ? 11 : 23
const tickBottom = xorLab ? 274 : 258
const px = x => 75 + 124 * x
const py = y => 201 - 124 * y
const coordinates = points => points.map(([x, y]) => `${px(x)},${py(y)}`).join(' ')
const plot = computed(() => {
  if (xor) return xorPlot(nonlinear.value, min, max)
  const { weight, bias } = gate.value
  const x1 = Math.max(min, (-bias - max) / weight)
  const x2 = Math.min(max, (-bias - min) / weight)
  const boundary = [[x1, -bias - weight * x1], [x2, -bias - weight * x2]]
  const region = [...boundary]
  if (x2 < max) region.push([max, min])
  region.push([max, max])
  if (x1 === min) region.push([min, max])
  return { boundary, region }
})
</script>

<template>
  <div class="lecture-interaction gate-lab" @keydown.esc.capture.stop.prevent="$event.target.blur()" @keydown.space.stop>
    <div>
      <table class="gate-table">
        <thead>
          <tr>
            <th>사과 두 개</th><th>입력 (x₁, x₂)</th>
            <th v-if="interactive">점수 z</th>
            <th>정답</th><th v-if="interactive">판정</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in gate.rows" :key="`${row.x}${row.y}`"
            :data-same-apples="xorLab && row.x === 0 && row.y === 0 ? '' : undefined"
            :data-gate-correct="interactive ? String(row.target === row.prediction) : undefined">
            <td><ApplePack :x="row.x" :y="row.y" /></td>
            <td><span v-if="!interactive">{{ color(row.x) }} · {{ color(row.y) }}</span> ({{ row.x }}, {{ row.y }})</td>
            <td v-if="interactive">{{ signed(row.score, 1) }}</td>
            <td :class="{ pack: row.target }">{{ row.target }} · {{ row.target ? '포장' : '제외' }}</td>
            <td v-if="interactive">{{ row.prediction }} {{ row.prediction === row.target ? '✓' : '✕' }}</td>
          </tr>
        </tbody>
      </table>
      <div v-if="interactive" class="control-row gate-controls" @touchstart.stop @touchend.stop>
        <template v-if="xor">
          <button type="button" data-gate-mode="linear" :aria-pressed="!nonlinear" @click="nonlinear = false">직선 하나</button>
          <button type="button" data-gate-mode="nonlinear" :aria-pressed="nonlinear" @click="nonlinear = true">꺾인 선 (ReLU)</button>
        </template>
        <template v-else>
          <label>가중치 w₁ <b>{{ gate.weight.toFixed(1) }}</b>
            <input data-param="w" type="range" min="0.4" max="1.6" step="0.1" :value="gate.weight"
              @input="controls.weight = $event.target.valueAsNumber" @keydown.stop>
          </label>
          <label>편향 b <b>{{ signed(gate.bias, 1) }}</b>
            <input data-param="b" type="range" min="-1.8" max="-0.3" step="0.1" :value="gate.bias"
              @input="controls.bias = $event.target.valueAsNumber" @keydown.stop>
          </label>
          <button type="button" data-gate-reset @click="controls = {}">초기화</button>
        </template>
        <strong data-gate-summary aria-live="polite">{{ correct }} / 4 일치</strong>
      </div>
      <div v-if="interactive && xor" class="condition">
        <strong aria-live="polite">{{ nonlinear ? '서로 다른 색만 포장' : '빨간 사과 두 개도 포장됨' }}</strong>
        <p class="gate-bridge">앞 장에서 빨강 둘은 ‘같은 색 단서’가 1이었어요.<br/>이번에는 빨강·초록 하나씩만 포장하니 빨강 둘의 정답은 0(제외)입니다.</p>
      </div>
    </div>
    <figure>
      <svg class="gate-plot" :viewBox="`0 0 310 ${xorLab ? 280 : 267}`" role="img"
        :aria-label="interactive ? `${kind.toUpperCase()}, ${nonlinear ? '한 번 꺾인 결정 경계' : '직선 결정 경계'}, 네 개 중 ${correct}개 일치` : xor ? '정답이 같은 두 쌍을 이은 대각선이 가운데서 교차합니다.' : '두 입력이 모두 1인 오른쪽 위 점만 정답이 1입니다.'">
        <rect :x="px(min)" :y="py(max)" :width="px(max)-px(min)" :height="py(min)-py(max)" fill="#f4f7fb" />
        <polygon v-if="interactive" class="gate-region" :points="coordinates(plot.region)" fill="#bce5d9" />
        <path :d="`M${px(min)} 201H${px(max)}M75 ${py(min)}V${py(max)}`" stroke="#657c96" stroke-width="1.6" />
        <path d="M75 77H199V201" stroke="#a4b6ca" stroke-dasharray="4 4" fill="none" />
        <polyline v-if="interactive && xor" class="gate-boundary" :points="coordinates(plot.boundary)"
          fill="none" stroke="#aa5a19" stroke-width="3" stroke-linejoin="round" />
        <line v-else-if="interactive" class="gate-boundary" :x1="px(plot.boundary[0][0])" :y1="py(plot.boundary[0][1])"
          :x2="px(plot.boundary[1][0])" :y2="py(plot.boundary[1][1])" stroke="#aa5a19" stroke-width="3" />
        <g v-else-if="xor" stroke-width="3.5">
          <line class="gate-link" x1="75" y1="201" x2="199" y2="77" stroke="#526886" stroke-dasharray="7 4" />
          <line class="gate-link" x1="75" y1="77" x2="199" y2="201" stroke="#117262" />
        </g>
        <g v-for="row in gate.rows" :key="`${row.x}${row.y}`" :transform="`translate(${px(row.x)},${py(row.y)})`"
          :data-gate-point="`${row.x},${row.y}`">
          <circle v-if="interactive && row.target !== row.prediction" class="gate-error" r="24" fill="none" stroke="#ad3c1e" stroke-width="3" />
          <circle :r="interactive && xor ? 12 : 17" :fill="row.target ? '#117262' : '#fff'" :stroke="row.target ? '#117262' : '#526886'" stroke-width="2.5" />
          <text y="6" class="gate-target" :fill="row.target ? '#fff' : '#183c52'">{{ row.target }}</text>
        </g>
        <circle v-if="interactive && nonlinear" :cx="px(plot.boundary[1][0])" :cy="py(plot.boundary[1][1])"
          r="3.5" fill="#aa5a19" />
        <g fill="#334963">
          <text x="75" :y="tickBottom">0</text><text x="199" :y="tickBottom">1</text>
          <text :x="tickLeft" y="206">0</text><text :x="tickLeft" y="82">1</text>
          <text x="283" y="206">x₁</text><text :x="tickLeft + (xorLab ? 3 : 0)" y="28">x₂</text>
        </g>
      </svg>
      <figcaption v-if="interactive && xor">점 안은 정답 · <b>색칠한 곳은 판정 1</b> · 고리는 오답</figcaption>
      <figcaption v-else-if="interactive">점 안은 정답 · <b>색칠한 영역은 판정 1</b><br/>w₁x₁ + x₂ + b ≥ 0이면 포장</figcaption>
      <figcaption v-else>{{ xor ? '정답이 같은 점끼리 이으면 두 선이 교차합니다.' : '오른쪽 위의 점 (1, 1)만 정답이 1입니다.' }}</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.gate-lab { grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 24px; font-variant-numeric: tabular-nums; }
.gate-table { margin: 0; }
.gate-table :is(th, td) { padding: 4px 6px; text-align: center; }
.gate-table td span { margin-right: 10px; color: var(--lecture-muted); }
.gate-table .pack, .gate-controls strong, figcaption b { color: #086653; font-weight: 750; }
.gate-table tr[data-gate-correct='false'] td:last-child { color: #9b3519; font-weight: 750; }
.gate-lab .apple-pack { display: block; height: 40px; width: 88px; margin: auto; }
.gate-controls, .gate-controls label { gap: 6px; }
.gate-controls strong { margin-left: auto; font-size: 16px; }
.gate-controls input { width: 85px; }
.gate-controls button { cursor: pointer; }
.gate-plot { text-anchor: middle; font-size: 16px; }
.gate-target { font-size: 18px; font-weight: 750; }
.gate-lab figure { text-align: center; }
.gate-lab figcaption { font-size: 15px; }
.condition { display: flex; justify-content: space-between; margin-top: 9px; font-size: 15px; }
.gate-bridge { margin: 0; line-height: 1.38; }
.condition { gap: 12px; align-items: baseline; }
.condition > strong { flex: 0 0 134px; }
.gate-table [data-same-apples] { background: #f4f7fa; }
.gate-table [data-same-apples] td:first-child { box-shadow: inset 3px 0 #597284; }
</style>
