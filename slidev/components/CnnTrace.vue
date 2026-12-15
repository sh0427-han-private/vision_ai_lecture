<script setup>
import { onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
import input from '../figures/apple-feature-input.png?url'
import tiles from '../figures/apple-feature-maps.png?url'
import metadata from '../figures/apple-feature-maps.json'
import trace from '../figures/apple-forward.json'

defineEmits(['close'])
const names = { pomegranate: '석류', fig: '무화과', 'Granny Smith': '사과 품종' }
const winner = trace.examples[0]
const steps = [
  ['입력', '사진 가운데를 잘라 내고, 색상별로 픽셀값을 조정합니다.', '모든 픽셀에 같은 방식으로 정규화를 적용합니다.'],
  ['특징 추출', '층을 지나며 각 지도의 가로·세로는 줄고, 채널 수는 늘어납니다.', '각 층에서 한 채널씩 골랐습니다. 밝기는 채널마다 따로 조정했습니다.'],
  ['분류부', '각 위치에서 512개 채널을 모두 조합해 후보별 반응 지도를 만듭니다.', '밝은 칸일수록 반응이 큽니다. 후보 번호는 순위가 아닙니다.'],
  ['점수 집계', '가장 큰 한 칸이 아니라, 지도 전체의 평균이 이 후보의 점수입니다.', '1,000개의 평균을 비교하면 어떤 후보가 1위일까요?'],
  ['모델의 답', `사과 사진을 본 모델이 가장 높은 점수를 준 후보는 ‘${names[winner.label] ?? winner.label}’입니다.`, '사진 속 물체를 분류한 점수입니다. 확률이나 불량 판정이 아닙니다.'],
]
const step = ref(0)
const forward = ref(null)
const layers = ['얕은 층', '중간 층', '깊은 층']
// Before the reveal, order by class ID, not score. Use the same scale in both views.
const candidates = [...trace.examples].sort((a, b) => a.index - b.index)
const sample = candidates[0]
const peak = Math.max(...sample.cells)
const scale = Math.max(...candidates.flatMap(candidate => candidate.cells))
const total = sample.cells.reduce((sum, x) => sum + x, 0)
const score = index => trace.scores[index].toFixed(2)
const last = steps.length - 1

function go(index) {
  if (index < 0 || index > last) return
  step.value = index
  forward.value.focus({ preventScroll: true })
}

onMounted(() => forward.value.focus({ preventScroll: true }))
</script>

<template>
  <section class="lecture-interaction cnn-trace" aria-label="사과 한 장으로 CNN 따라 보기"
    @pointerdown.stop @click.stop @touchstart.stop @touchend.stop @keydown.enter.stop @keydown.space.stop
    @keydown.left.stop.prevent="go(step - 1)" @keydown.right.stop.prevent="go(step + 1)" @keydown.esc.stop.prevent="$emit('close')">
    <div class="trace-header">
      <ol aria-label="CNN 계산 순서">
        <li v-for="([label], i) in steps" :key="label" :aria-current="step === i ? 'step' : undefined">
          <b>{{ i + 1 }}</b> {{ label }}
        </li>
      </ol>
      <button type="button" @click="$emit('close')">기본 화면</button>
    </div>

    <div class="trace-scene" :key="step">
      <h2>{{ steps[step][1] }}</h2>
      <div v-if="step === 0" class="trace-flow">
        <figure>
          <svg width="213" height="142" viewBox="0 0 960 640" role="img" aria-label="교육용 생성 사과 사진 가운데에서 자를 정사각형">
            <image :href="apple" width="960" height="640"/>
            <path d="M0 0H960V640H0Z M200 40H760V600H200Z" fill-rule="evenodd" fill="#142a47" opacity=".55"/>
            <rect x="200" y="40" width="560" height="560" fill="none" stroke="white" stroke-width="7"/>
          </svg>
          <figcaption>생성 사진 · 짧은 변 256픽셀</figcaption>
        </figure>
        <span class="trace-arrow" aria-hidden="true">→</span>
        <figure>
          <svg width="142" height="142" viewBox="0 0 224 224" role="img" aria-label="224×224로 자른 사과 가운데의 픽셀">
            <image :href="input" width="224" height="224"/>
            <circle cx="112.5" cy="112.5" r="5" fill="none" stroke="white" stroke-width="2"/>
          </svg>
          <figcaption>중앙 자르기 · 224×224×3</figcaption>
        </figure>
        <span class="trace-arrow" aria-hidden="true">→</span>
        <div class="trace-pixel">
          <strong>가운데 한 점의 RGB 정규화</strong>
          <div v-for="(value, i) in trace.rgb" :key="i">
            <b>{{ 'RGB'[i] }}</b><span>{{ value }}</span><span>→</span><strong>{{ trace.normalized[i].toFixed(2) }}</strong>
          </div>
        </div>
      </div>

      <div v-else-if="step === 1" class="trace-flow">
        <template v-for="(layer, i) in metadata.stages" :key="layer.layer">
          <span v-if="i" class="trace-arrow" aria-hidden="true">→</span>
          <figure class="trace-features">
            <div class="trace-stack">
              <svg :width="[139, 114, 88][i]" :viewBox="'0 ' + i * 102 + ' 96 96'" role="img"
                :aria-label="layers[i] + ' 채널 ' + layer.channels[0] + '의 실제 반응'">
                <image :href="tiles" width="402" height="300"/>
              </svg>
            </div>
            <figcaption>{{ layers[i] }} · {{ layer.shape[0] }}×{{ layer.shape[1] }} · <b>{{ layer.shape[2] }}채널</b></figcaption>
          </figure>
        </template>
      </div>

      <div v-else-if="step === 2 || step === 3" class="trace-flow">
        <template v-if="step === 2">
          <figure>
            <svg width="130" height="130" viewBox="0 204 96 96" role="img" aria-label="깊은 층 512개 채널 중 한 장">
              <image :href="tiles" width="402" height="300"/>
            </svg>
            <figcaption>13×13 · 512채널 중 1개 표시</figcaption>
          </figure>
          <span class="trace-arrow" aria-hidden="true">→</span>
          <div class="trace-operation">
            <strong>1×1 합성곱</strong>
            <span>각 위치에서 채널을 조합</span>
            <strong>ReLU</strong>
            <span>음수는 0으로</span>
          </div>
          <span class="trace-arrow" aria-hidden="true">→</span>
        </template>
        <div class="trace-maps">
          <figure v-for="{ index, cells } in (step === 2 ? candidates : [sample])" :key="index">
            <svg :width="step === 2 ? 106 : 147" viewBox="0 0 130 130" role="img" :aria-label="'후보 ' + index + '의 13×13 반응 지도'">
              <rect width="130" height="130" fill="#09232d"/>
              <rect v-for="(v, i) in cells" :key="i" :x="i % 13 * 10" :y="Math.floor(i / 13) * 10"
                width="9.7" height="9.7" fill="#fbe670" :opacity="v / scale"/>
            </svg>
            <figcaption>후보 {{ index }}</figcaption>
          </figure>
          <strong v-if="step === 2">13×13 지도 1,000장 중 3장</strong>
        </div>
        <template v-if="step === 3">
          <span class="trace-arrow" aria-hidden="true">→</span>
          <div class="trace-average">
            <span>13×13 = 169칸</span>
            <strong>{{ total.toFixed(2) }} ÷ 169</strong>
            <span>전체 합 ÷ 칸 수</span>
          </div>
          <span class="trace-arrow" aria-hidden="true">→</span>
          <div class="trace-comparison">
            <div>가장 큰 값 <b>{{ peak.toFixed(2) }}</b></div>
            <i class="trace-bar"></i>
            <div>평균 점수 <b>{{ score(sample.index) }}</b></div>
            <i class="trace-bar" :style="{ width: trace.scores[sample.index] / peak * 100 + '%' }"></i>
          </div>
        </template>
      </div>

      <div v-else class="trace-flow">
        <figure>
          <img :src="input" width="146" height="146" alt="앞에서 모델에 넣은 사과">
          <figcaption>입력 · 사과</figcaption>
        </figure>
        <div class="trace-ranking">
          <strong>ImageNet 후보 1,000개 중 상위 3개</strong>
          <div v-for="({ label, index }, rank) in trace.examples" :key="index">
            <span>{{ rank + 1 }}위</span>
            <span><b>{{ names[label] }}</b> · {{ label }}</span>
            <span class="trace-id">후보 {{ index }}</span>
            <i class="trace-bar" :style="{ width: trace.scores[index] / trace.scores[winner.index] * 100 + '%' }"></i>
            <b>{{ score(index) }}</b>
          </div>
        </div>
      </div>
    </div>

    <div class="trace-actions">
      <p role="status" aria-atomic="true"><span class="sr-only">{{ step + 1 }}단계. {{ steps[step][1] }} </span>{{ steps[step][2] }}</p>
      <button v-if="step !== last" type="button" :disabled="step === 0" @click="go(0)">처음부터</button>
      <button type="button" :disabled="step === 0" @click="go(step - 1)">이전</button>
      <button ref="forward" type="button" @click="go(step === last ? 0 : step + 1)">
        {{ step === last ? '처음부터' : step === last - 1 ? '모델의 답 보기' : '다음' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.cnn-trace { display: grid; grid-template-rows: 38px 1fr 44px; height: 334px; font-size: 15px; font-variant-numeric: tabular-nums; }
.trace-header, .trace-actions, .trace-header ol, .trace-header li { display: flex; align-items: center; }
.trace-header ol { flex: 1; margin: 0 32px 0 0; padding: 0; list-style: none; }
.trace-header li { margin: 0; gap: 7px; color: var(--lecture-muted); font-weight: 600; }
.trace-header li:not(:last-child) { flex: 1; }
.trace-header li:not(:last-child)::after { content: ''; flex: 1; border-top: 1px solid #bed0da; margin: 0 12px 0 6px; }
.trace-header li b { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: #edf2f8; }
.trace-header li[aria-current] { font-weight: 800; color: var(--lecture-blue); }
.trace-header li[aria-current] b, .trace-actions button:last-child { color: white; background: var(--lecture-blue); }
.trace-scene { display: grid; grid-template-rows: 37px 1fr; align-items: center; padding: 10px 0; }
.cnn-trace .trace-scene h2 { font-size: 21px; text-align: center; }
.trace-flow { display: flex; justify-content: space-evenly; align-items: center; text-align: center; }
.trace-flow :is(img, svg) { margin-inline: auto; display: block; }
.cnn-trace .trace-flow figcaption { font-size: 15px; margin-top: 5px; }
.trace-arrow { font-size: 27px; color: var(--lecture-blue); }
.trace-pixel, .trace-operation, .trace-average { display: grid; gap: 5px; }
.trace-pixel > div { display: grid; grid-template-columns: 30px 45px 40px 60px; align-items: center; margin: auto; font-size: 17px; }
.trace-pixel div b { background: var(--lecture-surface); }
.trace-pixel > strong { margin-bottom: 7px; }
.trace-features { width: 196px; }
.trace-stack { height: 147px; display: grid; place-items: center; }
.trace-features b, .trace-ranking > div:first-of-type, .trace-comparison div:nth-of-type(2) { color: var(--lecture-accent); font-weight: 780; }
.trace-operation strong, .trace-average strong { font-size: 20px; color: var(--lecture-blue); }
.trace-operation strong:nth-of-type(2) { margin-top: 7px; }
.trace-maps { display: grid; grid-auto-flow: column; column-gap: 11px; row-gap: 7px; }
.trace-maps > strong { grid-area: 2 / 1 / 3 / 4; }
.trace-average strong { font-size: 25px; }
.trace-comparison { width: 246px; text-align: left; }
.trace-comparison div { display: flex; align-items: baseline; justify-content: space-between; }
.trace-comparison div:nth-of-type(2) { margin-top: 15px; }
.trace-comparison b { font-size: 23px; }
.trace-bar { display: block; height: 13px; background: #aabccc; }
.trace-ranking > div:first-of-type i, .trace-comparison i:last-child { background: var(--lecture-accent); }
.trace-ranking { text-align: left; }
.trace-ranking > div { display: grid; grid-template-columns: 38px 172px 77px 201px 62px; gap: 7px; align-items: center; margin-top: 11px; }
.trace-id { color: var(--lecture-muted); font-size: 14px; }
.trace-ranking > div > b { font-size: 19px; text-align: right; }
.trace-actions { gap: 8px; border-top: 1px solid var(--lecture-line); padding-top: 9px; }
.trace-actions p { flex: 1; font-weight: 600; color: var(--lecture-accent); }
.cnn-trace button { min-width: 70px; padding: 6px 13px; border: 1px solid #a9bfd1; border-radius: 5px; font-size: 15px; font-weight: 700; }
.trace-actions button:last-child { min-width: 112px; border-color: var(--lecture-blue); }
.cnn-trace button:disabled { color: #687987; background: #f4f7fa; }
.cnn-trace button:enabled:hover { color: white; background: var(--lecture-ink); }
@media (prefers-reduced-motion: no-preference) {
  .trace-scene { animation: appear .18s ease-out; }
  @keyframes appear { from { opacity: .45; transform: translateY(3px); } }
}
/* Keep the walkthrough controls above Slidev's bottom navigation in short landscape viewports. */
@media (orientation: landscape) and (max-height: 600px) {
  .lecture-interaction.cnn-trace { grid-template-rows: 38px 44px 1fr; }
  .cnn-trace .trace-actions { grid-row: 2; }
}
</style>
