<script setup>
import { computed, ref } from 'vue'
import { featureExamples, rankNeighbors, shoeExamples } from '../lesson/representation-examples.js'

defineProps({ interactive: Boolean })
const query = ref('A')
const currentFeature = ref('shape')
const ranking = computed(() => rankNeighbors(query.value, currentFeature.value))
const queryShoe = computed(() => shoeExamples.find(shoe => shoe.id === query.value))
const signed = value => value.toString().replace('-', '−')
const formula = computed(() => `√[(${signed(ranking.value[0].dx)})² + (${signed(ranking.value[0].dy)})²]`)
</script>

<template>
  <div v-if="!interactive" class="shoe-intro">
    <div class="shoe-samples">
      <figure v-for="shoe in shoeExamples" :key="shoe.id" :class="{ query: shoe.id === 'A' }">
        <LearningShoe :shoe="shoe.id" decorative/>
        <figcaption><b>{{ shoe.id }} · {{ shoe.name }}</b><span v-if="shoe.id==='A'" class="tag">기준</span></figcaption>
      </figure>
    </div>
    <p class="embedding-note">임베딩은 사진의 특징을 숫자 묶음으로 나타낸 것입니다. 여기서는 숫자 두 개를 직접 정했습니다.</p>
    <div class="shoe-plots">
      <figure v-for="(axes, feature) in featureExamples" :key="feature">
        <h2>{{ axes.name }}을 기준으로 보면</h2>
        <ShoeFeaturePlot query="A" :feature="feature"/>
        <figcaption>가장 가까움 · <strong>{{ rankNeighbors('A', feature)[0].name }}</strong></figcaption>
      </figure>
    </div>
  </div>
  <div v-else class="lecture-interaction shoe-distance" @keydown.escape.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <div class="shoe-picker" role="group" aria-label="비교의 기준이 될 신발">
      <button v-for="shoe in shoeExamples" :key="shoe.id" type="button" :data-shoe-query="shoe.id" :aria-pressed="query === shoe.id" @click="query=shoe.id">
        <LearningShoe :shoe="shoe.id" decorative/>
        <b>{{ shoe.id }} · {{ shoe.name }}</b>
      </button>
    </div>
    <div class="distance-panels">
      <figure>
        <div class="control-row feature-switch" role="group" aria-label="특징 선택">
          <button v-for="(axes, feature) in featureExamples" :key="feature" type="button" :data-shoe-feature="feature"
            :aria-pressed="currentFeature === feature" @click="currentFeature=feature">{{ axes.name }} 특징</button>
        </div>
        <ShoeFeaturePlot :query="query" :feature="currentFeature"/>
      </figure>
      <section class="distance-output" aria-live="polite">
        <h2>기존 사진을 가까운 순서로 찾기</h2>
        <p class="query-position">기준 · {{ queryShoe.name }} ({{ queryShoe[currentFeature].join(', ') }})</p>
        <table aria-label="기준 신발에서 다른 신발까지의 유클리드 거리">
          <thead><tr><th scope="col">신발</th><th scope="col">특징 좌표</th><th scope="col">거리</th></tr></thead>
          <tbody>
            <tr v-for="shoe in ranking" :key="shoe.id" :data-rank-shoe="shoe.id">
              <th scope="row">{{ shoe.id }} · {{ shoe.name }}</th><td>({{ shoe[currentFeature].join(', ') }})</td><td>{{ shoe.distance.toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
        <p>가장 가까운 {{ ranking[0].id }}까지: {{ formula }} ≈ {{ ranking[0].distance.toFixed(2) }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.shoe-intro, .shoe-distance { display:grid; gap:10px; }
.shoe-intro { gap:7px; }
.shoe-samples, .shoe-picker { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:9px; }
.shoe-samples figure, .shoe-picker button { background:#f3f7fa; border:1px solid #d2dee9; border-radius:5px; padding:4px 8px; text-align:center; }
.shoe-samples .query, .shoe-picker button[aria-pressed='true'] { border:2px solid #25716b; background:#e8f4ef; }
.shoe-samples .learn-shoe { height:57px; }
.shoe-picker .learn-shoe { height:54px; }
.shoe-picker button { cursor:pointer; color:#173652; font-size:14px; }
.shoe-samples figcaption { margin-top:2px; }
.shoe-samples .tag { margin-left:6px; background:#d9eae7; padding:1px 5px; border-radius:3px; color:#225950; }
.shoe-plots, .distance-panels { display:grid; grid-template-columns:1fr 1fr; gap:13px; }
.shoe-plots figure, .distance-panels figure, .distance-output { background:#f6f9fb; border-top:2px solid #8eadbc; padding:8px 11px; }
.shoe-intro .embedding-note { color:#1d5365; font-size:15px; font-weight:680; padding:5px 9px; background:#eef5f9; border-left:3px solid #75a0b2; }
.shoe-plots figcaption { text-align:center; margin:0; }
.shoe-plots strong { color:#195f56; }
.shoe-plots .shoe-feature-plot { height:145px; }
.distance-output table { width:100%; border-collapse:collapse; color:#29455e; font-size:15px; margin:6px 0; font-variant-numeric:tabular-nums; }
.distance-output :is(th,td) { padding:5px 7px; text-align:left; border-bottom:1px solid #c9dae4; }
.distance-output tbody tr:first-child { background:#e4f2eb; font-weight:730; }
.distance-output p { font-size:15px; color:#195d56; font-weight:650; }
</style>
