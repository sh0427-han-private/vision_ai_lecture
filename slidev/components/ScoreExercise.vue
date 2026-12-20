<script setup>
import { computed, ref } from 'vue'
import { evaluate, scoreBins } from '../lesson/calculations.js'
import { dailyCapacity, operatingPoints, selectPoint } from '../lesson/alert-policy.js'

const props = defineProps({ mode: { type: String, default: 'interactive' } })
const selected = selectPoint()
const threshold = ref(selected.value)
const metrics = computed(() => props.mode === 'accuracy'
  ? evaluate(1)
  : operatingPoints.find(point => point.value === threshold.value))

function reset() {
  threshold.value = selected.value
}

const percent = value => value === null ? '정의 불가' : `${(100 * value).toFixed(1)}%`
const chartX = score => 39 + score * 318
const chartY = count => 138 - count * 2.16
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

      <div class="example-score wafer-score">
        <WaferInspectionGraphic crop defect small />
        <p>검사 영역 한 곳의 예시 점수 <b>0.60</b> → <strong>{{ 0.6 >= threshold ? '불량 후보 알림' : '알림 없음' }}</strong></p>
      </div>
      <div class="score-board">
        <figure>
          <h2>같은 100곳의 점수 분포</h2>
          <svg viewBox="0 0 378 170" role="img" aria-label="실제 정상과 불량의 점수 분포, 점선은 판정 기준">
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
          <figcaption>회색 정상 · 초록 불량　│　놓침 {{ metrics.fn }}건 · 오경보 {{ metrics.fp }}건</figcaption>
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
          <p class="score-details">정밀도 {{ percent(metrics.precision) }} · 재현율 {{ percent(metrics.recall) }}</p>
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
    <section v-if="mode === 'metrics'" class="metric-denominators" aria-label="같은 찾아낸 불량을 서로 다른 전체로 나눕니다">
      <div data-metric-comparison="precision">
        <b>알림 {{ metrics.alerts }}건 중 실제 불량</b>
        <div class="metric-ribbon" aria-hidden="true">
          <span v-for="i in metrics.alerts" :key="i" :class="i<=metrics.tp ? 'found' : 'false-alert'"></span>
        </div><span><strong>{{ metrics.tp }}건</strong> 찾아냄 + {{ metrics.fp }}건 잘못 알림</span>
      </div>
      <div data-metric-comparison="recall">
        <b>실제 불량 {{ metrics.tp + metrics.fn }}건 중 찾아낸 불량</b>
        <div class="metric-ribbon" aria-hidden="true">
          <span v-for="i in metrics.tp + metrics.fn" :key="i" :class="i<=metrics.tp ? 'found' : 'miss'"></span>
        </div><span><strong>{{ metrics.tp }}건</strong> 찾아냄 + {{ metrics.fn }}건 놓침</span>
      </div>
    </section>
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
.score-lab .score-details { margin-top: 7px; }

.wafer-score { display:flex; align-items:center; gap:9px; margin:6px 0; }
.wafer-score p { padding:0; }
.wafer-score .wafer-inspection { width:44px; height:33px; background:#496377; flex:none; }
.metric-denominators { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:11px; margin-top:12px; }
.metric-denominators > div { min-width:0; display:grid; gap:5px; align-content:start; background:#f3f8fb; border-top:2px solid #94afc4; padding:9px; font-size:14px; }
.metric-ribbon { display:flex; gap:2px; }
.metric-ribbon span { display:block; width:min(4.25%,14px); height:11px; background:#c5d2df; border-radius:2px; }
.metric-ribbon .found { background:#187866; }
.metric-ribbon .false-alert { background:#bc763d; }
.metric-ribbon .miss { border:1px dashed #a45d29; background:#ffeddc;}
</style>
