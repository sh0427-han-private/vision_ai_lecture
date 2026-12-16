<script setup>
import { computed, ref } from 'vue'
import { anomalyCutoffs, anomalyResults, defaultAnomalyCutoff, normalReference } from '../lesson/anomaly-demo.js'

const mode = ref('groups')
const cutoff = ref(defaultAnomalyCutoff)
const results = computed(() => anomalyResults(cutoff.value))
</script>

<template>
  <section class="lecture-interaction anomaly-lesson" :data-anomaly-view="mode">
    <div class="control-row anomaly-modes" role="group" aria-label="특징 활용 예시" @keydown.stop @keydown.esc.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
      <button type="button" :aria-pressed="mode === 'groups'" @click="mode = 'groups'">정답으로 나누기 / 비슷한 것끼리 묶기</button>
      <button type="button" :aria-pressed="mode === 'reference'" @click="mode = 'reference'">정상 기준과 비교하기</button>
    </div>

    <div v-if="mode === 'groups'" class="anomaly-groups">
      <TransferFeatures branches />
      <aside class="p46-note">가까운 값을 묶으면 정상 8과 불량 9가 같은 묶음에 들어갑니다.</aside>
    </div>

    <div v-else class="anomaly-example" aria-label="정상 기준과 비교하는 부품 검사">
      <div class="control-row anomaly-cutoff" @keydown.stop @keydown.esc.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
        <label>이상 후보 기준
          <select v-model.number="cutoff">
            <option v-for="value in anomalyCutoffs" :key="value" :value="value">{{ value }}</option>
          </select>
        </label>
        <button type="button" @click="cutoff = defaultAnomalyCutoff">초기화</button>
        <span>기준 밝기와의 차이가 이 값 이상이면 후보입니다.</span>
      </div>
      <figure>
        <div class="anomaly-cases" aria-live="polite" aria-atomic="true">
          <section class="anomaly-case reference" data-anomaly-case="reference">
            <h2>정상 기준</h2>
            <p class="case-truth">정상 부품에서 고른 예</p>
            <AnomalyPartScene scene="reference" :gray="normalReference" />
            <p>기준 밝기 <strong>{{ normalReference }}</strong></p>
          </section>
          <section v-for="item in results" :key="item.id" class="anomaly-case"
            :data-anomaly-case="item.id" :data-candidate="item.candidate" :data-defective="item.defective">
            <h2>{{ item.name }}</h2>
            <p class="case-truth">실제 상태 · {{ item.defective ? '불량' : '정상' }}</p>
            <AnomalyPartScene :scene="item.id" :gray="item.gray" />
            <p>밝기 차이 |{{ item.gray }} − {{ normalReference }}| = <strong data-difference>{{ item.difference }}</strong></p>
            <p class="anomaly-status">{{ item.candidate ? '이상 후보' : '후보 아님' }}</p>
          </section>
        </div>
        <figcaption>점선은 같은 비교 위치입니다. 그림과 숫자는 교육용이며 실제 검사 결과가 아닙니다.</figcaption>
      </figure>
      <aside class="p46-note">정상 부품의 반사도 기준에서 멀어질 수 있습니다. 이상 후보에 올랐다는 것만으로 불량을 확정하지 않습니다.</aside>
    </div>
  </section>
</template>

<style scoped>
.anomaly-lesson, .anomaly-groups, .anomaly-example { display: grid; gap: 8px; }
.anomaly-example { gap: 6px; }
.anomaly-groups :deep([data-feature-branches]) { max-height: 241px; }
.anomaly-modes { justify-content: center; }
.anomaly-modes button { font-size: 15px; }
.anomaly-cutoff { justify-content: center; }
.anomaly-cutoff span { margin-left: 5px; color: var(--lecture-muted); }
.anomaly-cases { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.anomaly-case { padding: 6px 9px; border: 1px solid var(--lecture-line); border-top: 3px solid #8baec5; border-radius: 4px; background: var(--lecture-surface); text-align: center; }
.anomaly-case.reference { border: 1px dashed #507b97; border-top: 3px solid #507b97; }
.anomaly-case .case-truth { color: var(--lecture-muted); font-size: 13px; margin-top: 2px; }
.anomaly-case .anomaly-part { height: 76px; }
.anomaly-case > p { font-size: 14px; }
.anomaly-case .anomaly-status { background: #e9f3f2; color: #22595d; border-radius: 3px; padding: 3px; margin-top: 5px; font-size: 15px; font-weight: 740; }
.anomaly-case[data-candidate='true'] .anomaly-status { background: #f5e6d3; color: #824510; }
.p46-note { border-left: 2px solid #7caea8; background: #eef7f5; color: #244e61; padding: 5px 10px; font-size: 14px; font-weight: 620; }
</style>
