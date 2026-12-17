<script setup>
import { computed, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { anomalyCutoffs, anomalyResults, defaultAnomalyCutoff, normalReference } from '../lesson/anomaly-demo.js'

const { $clicks } = useSlideContext()
const { next, prev } = useNav()
const step = computed(() => Math.max(0, Math.min(4, Math.trunc($clicks.value) || 0)))
const revealed = computed(() => step.value === 2)
const letters = ['A', 'B', 'C']
const cutoff = ref(defaultAnomalyCutoff)
const results = computed(() => anomalyResults(cutoff.value))
const scoreOf = id => anomalyResults(defaultAnomalyCutoff).find(part => part.id === id).difference
const dentScore = scoreOf('dent')
const reflectionScore = scoreOf('reflection')
const summaries = anomalyCutoffs.map(value => ({
  value,
  candidates: anomalyResults(value).flatMap((item, i) => item.candidate ? [letters[i]] : []).join('·') || '없음',
}))

watch(step, (value) => {
  if (value === 1) cutoff.value = defaultAnomalyCutoff
})
function resetComparison() {
  cutoff.value = defaultAnomalyCutoff
  if (revealed.value) prev()
}
</script>

<template>
  <section class="lecture-interaction anomaly-lesson" :data-anomaly-step="step">
    <div v-if="step === 0" class="anomaly-groups">
      <TransferFeatures branches />
      <aside class="p46-note">가까운 값을 묶으면 정상 8과 불량 9가 같은 묶음에 들어갑니다.</aside>
    </div>
    <PixelDistance v-else-if="step === 3" />
    <InspectionData v-else-if="step === 4" />
    <div v-else class="anomaly-example" aria-label="정상 기준과 비교하는 부품 검사">
      <div class="control-row anomaly-cutoff" role="group" aria-label="밝기 차이 기준 비교"
        @keydown.right.stop.prevent="next()" @keydown.left.stop.prevent="prev()"
        @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()"
        @touchstart.stop @touchend.stop>
        <span>밝기 차이가 기준 이상이면 후보입니다.</span>
        <button v-for="item in summaries" :key="item.value" type="button" :data-cutoff="item.value"
          :aria-pressed="cutoff === item.value" @click.stop="cutoff = item.value">
          기준 {{ item.value }}<span v-if="revealed"> · 후보 {{ item.candidates }}</span>
        </button>
        <button type="button" @click.stop="resetComparison">초기화</button>
      </div>
      <figure>
        <div class="anomaly-cases" aria-live="polite" aria-atomic="true">
          <section class="anomaly-case reference" data-anomaly-case="reference">
            <h2>정상 기준</h2>
            <p class="case-truth">정상 부품에서 고른 예</p>
            <AnomalyPartScene scene="reference" :gray="normalReference" />
            <p>기준 밝기 <strong>{{ normalReference }}</strong></p>
          </section>
          <section v-for="(item, index) in results" :key="item.id" class="anomaly-case"
            :data-anomaly-case="item.id" :data-candidate="item.candidate" :data-defective="revealed ? item.defective : null">
            <h2>{{ letters[index] }} · {{ revealed ? item.name : '비교 부품' }}</h2>
            <p v-if="revealed" class="case-truth">실제 상태 · {{ item.defective ? '불량' : '정상' }}</p>
            <p v-else class="case-truth">실제 상태 · ?</p>
            <AnomalyPartScene :scene="item.id" :gray="item.gray" :revealed="revealed" />
            <p>밝기 차이 |{{ item.gray }} − {{ normalReference }}| = <strong data-difference>{{ item.difference }}</strong></p>
            <p class="anomaly-status">{{ item.candidate ? '이상 후보' : '후보 아님' }}</p>
          </section>
        </div>
        <figcaption>점선은 같은 비교 위치입니다. 그림과 숫자는 교육용이며 실제 검사 결과가 아닙니다.</figcaption>
      </figure>
      <aside v-if="revealed" class="p46-note feature-review">
        <div data-feature-limit>
          <strong>밝기 차이가 큰 순서로는 찍힘만 고를 수 없어요.</strong>
          <p>찍힘 {{ dentScore }}가 후보라면 정상 반사 {{ reflectionScore }}도 후보입니다.</p>
        </div>
        <div>
          <strong>찍힘의 크기와 모양을 보면 어떨까요? 새 부품으로 확인해요.</strong>
          <ul><li data-feature-followup="acquisition">조명·촬영 조건 고정</li><li data-feature-followup="shape">표면의 경계·형태 비교</li><li data-feature-followup="references">여러 정상 부품과 비교</li></ul>
        </div>
      </aside>
      <aside v-else class="p46-note prediction">
        <strong>세 부품 중 하나만 불량입니다. 어느 부품일까요?</strong>
        <p>기준을 30 → 53 → 55로 높이면 어떤 부품이 후보로 남을까요?</p>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.anomaly-lesson, .anomaly-groups, .anomaly-example { display: grid; gap: 8px; }
.anomaly-example { gap: 4px; }
.anomaly-groups :deep([data-feature-branches]) { max-height: 241px; }
.anomaly-cutoff { justify-content: center; }
.prediction { text-align: center; }
.anomaly-cutoff > span { margin-right: 5px; color: var(--lecture-muted); }
.anomaly-cases { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.anomaly-case { padding: 6px 9px; border: 1px solid var(--lecture-line); border-top: 3px solid #8baec5; border-radius: 4px; background: var(--lecture-surface); text-align: center; }
.anomaly-case.reference { border: 1px dashed #507b97; border-top: 3px solid #507b97; }
.anomaly-case .case-truth { color: var(--lecture-muted); font-size: 13px; margin-top: 2px; }
.anomaly-case .anomaly-part { height: 80px; }
.anomaly-case > p { font-size: 14px; }
.anomaly-case .anomaly-status { background: #e9f3f2; color: #22595d; border-radius: 3px; padding: 3px; margin-top: 5px; font-size: 15px; font-weight: 740; }
.anomaly-case[data-candidate='true'] .anomaly-status { background: #f5e6d3; color: #824510; }
.p46-note { border-left: 2px solid #7caea8; background: #eef7f5; color: #244e61; padding: 5px 10px; font-size: 14px; font-weight: 620; }
.feature-review { display: grid; grid-template-columns: .87fr 1.13fr; gap: 14px; padding-block: 4px; }
.feature-review > :last-child { border-left: 1px solid #b8d6d0; padding-left: 12px; }
.feature-review ul { display: flex; flex-wrap: wrap; gap: 2px 8px; margin: 0; padding: 0; list-style: none; }
.feature-review li { margin: 0; font-size: 12px; font-weight: 650; }
.feature-review li:not(:first-child) { border-left: 1px solid #a9cbc3; padding-left: 8px; }
</style>
