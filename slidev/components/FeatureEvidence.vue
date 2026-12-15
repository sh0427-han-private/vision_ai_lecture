<script setup>
import { nextTick, ref } from 'vue'
import { onSlideLeave } from '@slidev/client'
import input from '../figures/apple-feature-input.png?url'
import maps from '../figures/apple-feature-maps.png?url'
import metadata from '../figures/apple-feature-maps.json'

const stageNames = ['얕은 층', '중간 층', '깊은 층']
const panelSize = 96
const panelStep = 102
const following = ref(false)
const launch = ref(null)
onSlideLeave(() => { following.value = false })

function closeTrace() {
  following.value = false
  nextTick(() => launch.value?.focus({ preventScroll: true }))
}
</script>

<template>
  <CnnTrace v-if="following" @close="closeTrace" />
  <div v-else class="feature-evidence">
    <figure class="feature-stage feature-input">
      <h2>입력 사진</h2><p>224×224×3</p>
      <img :src="input" alt="공식 전처리를 거친 224×224 사과 사진">
      <figcaption>모델에 넣은 교육용 사과</figcaption>
      <button ref="launch" class="trace-launch" type="button" @pointerdown.stop @keydown.enter.stop @keydown.space.stop
        @click.stop="following = true">CNN 따라 보기 <span aria-hidden="true">→</span></button>
    </figure>
    <figure v-for="(stage, row) in metadata.stages" :key="stage.layer" class="feature-stage" :class="`feature-stage-${row}`">
      <h2>{{ stageNames[row] }}</h2><p>{{ stage.shape.join('×') }}</p>
      <div class="feature-tiles">
        <svg v-for="(channel, column) in stage.channels" :key="channel" :viewBox="`${column * panelStep} ${row * panelStep} ${panelSize} ${panelSize}`" role="img" :aria-label="`${stageNames[row]}의 채널 ${channel} 특징 맵`">
          <image :href="maps" width="402" height="300"/>
        </svg>
      </div>
      <figcaption>features[{{ stage.layer }}] · 4 / {{ stage.shape[2] }}채널<br>{{ stage.channels.join(', ') }}</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.trace-launch { width: 100%; margin-top: 9px; min-height: 56px; padding: 7px; touch-action: manipulation; color: white; background: var(--lecture-blue); font-size: 19px; font-weight: 700; border-radius: 5px; }
@media (pointer: coarse) {
  .trace-launch { min-height: 72px; }
  .feature-input img { height: 146px; }
}
.trace-launch:hover { background: var(--lecture-ink); }
.trace-launch:focus-visible { outline: 3px solid #b65e1e; outline-offset: 2px; }
/* Short landscape viewports can place Slidev's transparent navigation over the bottom of the slide. */
@media (orientation: landscape) and (max-height: 600px) {
  .feature-input { display: grid; align-content: start; grid-template-columns: minmax(0, 1fr); }
  .feature-input .trace-launch { grid-row: 3; }
}
</style>
