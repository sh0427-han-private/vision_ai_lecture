<script setup>
import { computed, ref } from 'vue'
import { evaluate, scoreBins } from '../lesson/calculations.js'
import { dailyCapacity, operatingPoints, selectPoint } from '../lesson/alert-policy.js'

const props = defineProps({ mode: { type: String, default: 'interactive' } })
const selected = selectPoint()
const threshold = ref(selected.value)
const showMetrics = ref(false)
const details = ref(null)
const metrics = computed(() => props.mode === 'accuracy'
  ? evaluate(1)
  : operatingPoints.find(point => point.value === threshold.value))

function reset() {
  threshold.value = selected.value
  showMetrics.value = false
  details.value.open = false
}

const percent = value => value === null ? '정의 불가' : `${(100 * value).toFixed(1)}%`
const chartX = score => 39 + score * 318
const chartY = count => 138 - count * 2.16
const metricY = value => 138 - value * 115
</script>

<template>
  <div class="lecture-interaction score-lab" @keydown.stop @keydown.esc.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
    <template v-if="mode === 'interactive'">
      <div class="control-row score-controls">
        <label>불량 알림 기준
          <select v-model.number="threshold">
            <option v-for="{ value } in operatingPoints" :key="value" :value="value">{{ value.toFixed(2) }}</option>
          </select>
        </label>
        <button type="button" @click="reset">초기화</button>
        <div class="capacity-status" aria-live="polite" :data-capacity-status="metrics.alerts > dailyCapacity ? 'over' : 'within'">
          알림 <strong data-score="alerts">{{ metrics.alerts }}</strong>건 · 놓친 불량 <strong>{{ metrics.fn }}</strong>건
          <span v-if="metrics.alerts > dailyCapacity">한도 {{ metrics.alerts - dailyCapacity }}건 초과</span>
          <span v-else>한도 이내</span>
        </div>
      </div>
      <p class="example-score">점수가 기준 이상이면 알립니다. 점수 0.60인 사과는 <strong>{{ 0.6 >= threshold ? '불량 알림' : '알림 없음' }}</strong>입니다.</p>
      <div class="score-board">
        <figure>
          <div class="score-figure-header">
            <h2>{{ showMetrics ? '같은 100건의 평가 지표' : '같은 100건의 점수 분포' }}</h2>
            <button type="button" :aria-pressed="showMetrics" @click="showMetrics = !showMetrics">정밀도·재현율</button>
          </div>
          <svg v-if="showMetrics" viewBox="0 0 378 170" role="img" aria-label="임계값별 정밀도와 재현율">
            <rect :x="chartX(threshold) - 17" y="16" width="34" height="124" rx="4" fill="#e6effa" />
            <g v-for="tick in [0, .25, .5, .75, 1]" :key="tick" fill="#315d69">
              <line x1="39" x2="357" :y1="metricY(tick)" :y2="metricY(tick)" stroke="#dce8ec" />
              <text x="34" :y="metricY(tick) + 4" text-anchor="end">{{ 100 * tick }}%</text>
            </g>
            <g v-for="point in operatingPoints" :key="point.value" fill="#315d69">
              <circle v-if="point.precision !== null" :cx="chartX(point.value) - 7" :cy="metricY(point.precision)" r="5" fill="#15599c" />
              <rect :x="chartX(point.value) + 2" :y="metricY(point.recall) - 5" width="10" height="10" fill="#14776f" />
              <text :x="chartX(point.value)" y="154" text-anchor="middle">{{ point.value.toFixed(2) }}</text>
            </g>
            <text x="357" y="168" text-anchor="end" fill="#536b78">판정 기준 →</text>
          </svg>
          <svg v-else viewBox="0 0 378 170" role="img" aria-label="실제 정상과 불량의 점수 분포, 점선은 판정 기준">
            <g v-for="tick in [0, 10, 20, 30, 40, 50]" :key="tick" fill="#536b78" text-anchor="end">
              <line :x1="chartX(0)" :x2="chartX(1)" :y1="chartY(tick)" :y2="chartY(tick)" stroke="#dce8ec" />
              <text x="32" :y="chartY(tick) + 4">{{ tick }}</text>
            </g>
            <g v-for="{ score, defective, normal } in scoreBins" :key="score" fill="#315d69" text-anchor="middle">
              <rect :x="chartX(score) - 12" :y="chartY(normal)" width="24" :height="normal * 2.16" fill="#9aaebc" />
              <rect :x="chartX(score) - 12" :y="chartY(normal + defective)" width="24" :height="defective * 2.16" fill="#218c74" />
              <text :x="chartX(score)" :y="chartY(normal + defective) - 5">{{ normal + defective }}</text>
              <text :x="chartX(score)" y="154">{{ score.toFixed(1) }}</text>
            </g>
            <line :x1="chartX(threshold)" :x2="chartX(threshold)" y1="17" y2="138" stroke="#bd7d37" stroke-width="2" stroke-dasharray="5 3" />
            <text :x="chartX(threshold) + 5" y="17" fill="#935820">기준 {{ threshold.toFixed(2) }}</text>
            <text x="357" y="168" text-anchor="end" fill="#536b78">불량 점수 →</text>
          </svg>
          <figcaption v-if="showMetrics" aria-live="polite">
            <span class="precision-key">● 정밀도 {{ percent(metrics.precision) }}</span>　
            <span class="recall-key">■ 재현율 {{ percent(metrics.recall) }}</span>
          </figcaption>
          <figcaption v-else>회색 · 실제 정상　 초록 · 실제 불량</figcaption>
        </figure>
        <section aria-live="polite">
          <h2>정답 × 예측</h2>
          <table class="threshold-table" aria-label="100건의 정답과 예측 비교">
            <thead><tr><td>정답 ↓ / 예측 →</td><th scope="col">불량</th><th scope="col">정상</th></tr></thead>
            <tbody>
              <tr><th scope="row">실제 불량 · 20건</th><td><strong data-score="tp">{{ metrics.tp }}</strong>찾아낸 불량</td><td class="score-missed"><strong data-score="fn">{{ metrics.fn }}</strong>놓친 불량</td></tr>
              <tr><th scope="row">실제 정상 · 80건</th><td class="score-false"><strong data-score="fp">{{ metrics.fp }}</strong>잘못 알린 정상</td><td><strong data-score="tn">{{ metrics.tn }}</strong>정상으로 통과</td></tr>
            </tbody>
          </table>
          <details ref="details" class="score-details">
            <summary>정밀도와 재현율 미리 보기</summary>
            <p>정밀도 {{ percent(metrics.precision) }} · 재현율 {{ percent(metrics.recall) }}</p>
          </details>
        </section>
      </div>
    </template>
    <table v-if="mode === 'metrics'" class="capacity-table" aria-label="검증용 100건에서 기준별 알림 수와 놓친 불량 수">
      <thead>
        <tr><th scope="col">기준</th><th scope="col">하루 알림</th><th scope="col">놓친 불량</th><th scope="col">하루 {{ dailyCapacity }}건까지 확인할 수 있다면?</th></tr>
      </thead>
      <tbody>
        <tr v-for="point in operatingPoints" :key="point.value" :data-threshold="point.value.toFixed(2)" :data-selected="point === selected">
          <th scope="row">{{ point.value.toFixed(2) }}</th>
          <td>
            <div class="capacity-scale">
              <span>{{ point.alerts }}건</span>
              <svg viewBox="0 0 54 14" aria-label="수직선: 하루 처리 한도 25건" role="img">
                <rect x="0" y="3" :width="point.alerts" height="8" :fill="point.alerts > dailyCapacity ? '#bb7439' : '#377d79'"/>
                <line :x1="dailyCapacity" :x2="dailyCapacity" y1="0" y2="14" stroke="#142a47" stroke-width="1.2" stroke-dasharray="2 1"/>
              </svg>
            </div>
          </td>
          <td>{{ point.fn }}건</td>
          <td v-if="point.alerts > dailyCapacity">한도 초과</td>
          <td v-else-if="point === selected">선택 · 한도 안에서 놓친 불량이 가장 적습니다</td>
          <td v-else>한도 이내지만 불량을 {{ point.fn - selected.fn }}건 더 놓칩니다</td>
        </tr>
      </tbody>
    </table>
    <AccuracyWaffle v-if="mode === 'accuracy'"/>
    <div v-if="mode === 'metrics'" class="score-counts" aria-live="polite">
      <div><span>찾아낸 불량 · TP</span><strong data-score="tp">{{ metrics.tp }}</strong></div>
      <div><span>놓친 불량 · FN</span><strong data-score="fn">{{ metrics.fn }}</strong></div>
      <div><span>잘못 알린 정상 · FP</span><strong data-score="fp">{{ metrics.fp }}</strong></div>
      <div><span>정상으로 통과 · TN</span><strong data-score="tn">{{ metrics.tn }}</strong></div>
    </div>
    <div v-if="mode === 'metrics'" class="score-metrics">
      <strong>기준 {{ selected.value.toFixed(2) }}</strong>
      <strong>정밀도 {{ metrics.tp }} ÷ {{ metrics.alerts }} ≈ {{ percent(metrics.precision) }}</strong>
      <strong>재현율 {{ metrics.tp }} ÷ {{ metrics.tp + metrics.fn }} = {{ percent(metrics.recall) }}</strong>
    </div>
    <div v-if="mode === 'accuracy'" class="score-metrics">
      <strong>정확도 {{ metrics.tn }} ÷ {{ metrics.tn + metrics.fn }} = {{ percent(metrics.accuracy) }}</strong>
      <strong>알림 0건</strong>
      <strong>불량 <span data-score="fn">{{ metrics.fn }}</span>건 모두 놓침</strong>
    </div>
  </div>
</template>

<style scoped>
.capacity-status { min-width: 300px; margin-left: 24px; font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; }
.capacity-status span { margin-left: 8px; color: var(--lecture-accent); }
.capacity-status[data-capacity-status='over'] span { color: #994b18; }
.capacity-table { font-size: 16px; font-variant-numeric: tabular-nums; border-collapse: collapse; }
.capacity-table :is(td, th) { text-align: center; padding: 6px 12px; border-bottom: 1px solid var(--lecture-line); }
.capacity-scale { display: flex; gap: 4px; align-items: center; justify-content: center; white-space: nowrap; }
.capacity-scale span { min-width: 3ch; }
.capacity-scale svg { width: 65px; height: 17px; }
.capacity-table tr > :last-child { width: 49%; text-align: left; }
.capacity-table tr[data-selected='true'] { color: var(--lecture-accent); background: #e5f4ed; font-weight: 720; }
.threshold-table :is(th, td) { text-align: center; }
.score-lab .score-details[open] > p { margin-top: 7px; }
.score-figure-header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px; }
.score-figure-header button { border: 1px solid #7c9dc1; border-radius: 5px; padding: 2px 7px; font-size: 12px; }
.score-figure-header button[aria-pressed='true'] { background: #e6effa; color: #15599c; }
.precision-key { color: #15599c; }
.recall-key { color: #14776f; }
</style>
