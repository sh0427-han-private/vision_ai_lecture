<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { useLectureStep } from '../lesson/useLectureStep.js'
import { createParkRenderer } from '../lesson/park-renderer.js'
import photoUrl from '../figures/park-1280.png?url'

const step = useLectureStep(7)
const { $page, $renderContext } = useSlideContext()
const { currentSlideNo, isPrintMode } = useNav()
const showStatic = computed(() => !['slide', 'presenter'].includes($renderContext.value) || isPrintMode.value)
const active = computed(() => !showStatic.value && currentSlideNo.value === $page.value)
const sceneDescriptions = [
  '공원 사진의 장면, 사람과 자전거, 행동과 앞뒤',
  '달리는 사람을 중심으로 원본 160×160 영역 확대',
  '원본 160×160 픽셀의 숫자 배열과 동일한 40×40 영역 확대',
  '같은 픽셀에 담긴 R·G·B의 세 값',
  '동일한 픽셀 위치를 보여주는 빨강·초록·파랑 채널',
  '같은 픽셀의 RGB를 합친 원본 160×160 색',
  '공원 사진에서 분류와 물체 탐지',
  '공원 사진의 RGB와 모델의 입력과 출력',
]
const flow = {
  infer: [
    ['입력', '새 공원 사진을 RGB 숫자로 읽습니다.'],
    ['모델', '학습한 가중치로 색과 모양의 패턴을 찾습니다. 추론 중에는 가중치를 바꾸지 않습니다.'],
    ['출력', '사람과 자전거의 이름과 위치를 예측합니다.'],
  ],
  train: [
    ['사진과 정답', '여러 사진의 물체에 이름과 위치를 붙입니다.'],
    ['학습', '예측과 정답의 차이가 줄도록 가중치를 조정합니다.'],
    ['학습된 가중치', '배운 가중치를 저장해 새 사진에 그대로 적용합니다.'],
  ],
}
const host = ref()
const paper = ref()
const canvas = ref()
const ink = ref()
const view = shallowRef(null)
const failed = ref(false)
const intro = ref(true)
const task = ref('detect')
const flowType = ref('infer')
let controller
let loadedPhoto
let stop
let revision = 0

function loadPhoto() {
  if (!loadedPhoto) {
    const photo = new Image()
    photo.src = photoUrl
    loadedPhoto = photo.decode().then(() => photo).catch(error => {
      loadedPhoto = undefined
      throw error
    })
  }
  return loadedPhoto
}
function dispose() {
  controller?.destroy()
  controller = undefined
}
async function activate(open) {
  const ticket = ++revision
  dispose()
  view.value = null
  failed.value = false
  if (!open) return
  try {
    const [photo] = await Promise.all([loadPhoto(), nextTick()])
    if (ticket !== revision || !host.value) return
    controller = createParkRenderer({
      host: host.value, bg: paper.value, stage: canvas.value, annot: ink.value, photo,
      initial: step.value,
      onFrame: state => { view.value = state },
      onError: () => { failed.value = true },
    })
    controller.intro(intro.value)
    controller.task(task.value)
  } catch {
    if (ticket === revision) failed.value = true
  }
}
onMounted(() => { stop = watch(active, activate, { immediate: true, flush: 'post' }) })
onBeforeUnmount(() => {
  ++revision
  stop?.()
  dispose()
})
watch(step, value => controller?.moveTo(value), { flush: 'post' })
watch(intro, value => controller?.intro(value))
watch(task, value => controller?.task(value))

function visualKeys(event) {
  if (!event.altKey && !event.ctrlKey && !event.metaKey && step.value === 2) {
    const delta = { ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowDown: [0, 1] }[event.key]
    if (event.shiftKey && delta && controller?.offset(...delta)) {
      event.preventDefault()
      event.stopPropagation()
    } else if (view.value?.arrayReady && ['+', '=', '-', '_'].includes(event.key)) {
      event.preventDefault()
      event.stopPropagation()
      controller.zoomStep(['+', '='].includes(event.key) ? 1.7 : 1 / 1.7)
    }
  }
}
function localTouch(event) {
  if (step.value === 2) event.stopPropagation()
}
</script>

<template>
  <section class="lecture-interaction park-lesson" aria-label="공원 사진으로 사진과 픽셀의 관계 알아보기" :data-phase="step">
    <div class="park-visual" :class="{ 'park-array': step === 2 }">
      <div v-if="active && !failed" ref="host" class="park-canvases"
        :data-renderer="view?.mode" :data-region="view?.region?.join(',')"
        :data-pose="view?.phase" :data-motion="view?.travelling ? 'moving' : 'still'"
        :data-scale="view?.scale" :data-numeric="view?.numeric"
        :data-rgb="view?.rgb?.join(',')" :data-rgb-mix="view?.rgbMix"
        :data-channel-gap="view?.gap" :data-channels="view?.channels"
        @touchstart="localTouch" @touchend="localTouch">
        <canvas ref="paper" aria-hidden="true" />
        <canvas ref="canvas" class="park-input" tabindex="0"
          :aria-label="sceneDescriptions[step]" :aria-describedby="step >= 3 && step <= 5 && view ? 'park-selected-rgb' : undefined" @keydown="visualKeys" />
        <canvas ref="ink" aria-hidden="true" class="park-ink" />
        <p v-if="!view" class="park-wait" role="status">사진의 픽셀을 읽는 중입니다.</p>
      </div>
      <figure v-else-if="showStatic || failed" class="park-still">
        <img :src="photoUrl" width="1280" height="853" alt="가을 공원에서 달리는 사람과 자전거를 타는 사람">
        <figcaption>{{ failed ? '사진의 RGB 숫자를 읽지 못했습니다.' : '장면 → 원본 160×160 → 픽셀의 RGB 값 → 채널 분리·합성' }}</figcaption>
      </figure>

      <aside v-if="active && step === 6 && view && !failed" class="park-answer result-panel"
        :style="{ opacity: view.resultOpacity }" :inert="view.resultOpacity < .8" aria-label="분류와 탐지 비교">
        <div class="control-row">
          <button type="button" :aria-pressed="task === 'class'" @click="task = 'class'">분류</button>
          <button type="button" :aria-pressed="task === 'detect'" @click="task = 'detect'">탐지</button>
        </div>
        <strong>{{ task === 'class' ? '사진 전체는 어떤 장면? → 공원' : '무엇이 어디에 있나요? → 사람·자전거와 위치' }}</strong>
        <small>설명용 예시</small>
      </aside>

      <div v-if="active && step === 7 && view && !failed" class="park-flow" :style="{ opacity: view.flowOpacity }"
        :inert="view.flowOpacity < .8" aria-label="학습과 추론 비교">
        <div class="control-row">
          <button type="button" :aria-pressed="flowType === 'infer'" @click="flowType = 'infer'">추론 · 새 사진</button>
          <button type="button" :aria-pressed="flowType === 'train'" @click="flowType = 'train'">학습 · 정답 있는 예시</button>
        </div>
        <ol class="concept-cards">
          <li v-for="([name, description], index) in flow[flowType]" :key="index" class="concept-card">
            <b>{{ name }}</b><p>{{ description }}</p>
          </li>
        </ol>
        <small>{{ flowType === 'infer' ? '설명용 예시 · 실제 추론 아님' : '설명용 예시 · 실제 학습 아님' }}</small>
      </div>
    </div>

    <output v-if="step >= 3 && step <= 5 && view" id="park-selected-rgb" class="sr-only">
      선택한 픽셀: x {{ view.xy[0] }}, y {{ view.xy[1] }},
      R {{ view.rgb[0] }}, G {{ view.rgb[1] }}, B {{ view.rgb[2] }}
    </output>

    <div class="park-meta">
      <div v-if="active && !failed && [0, 2, 5].includes(step)" class="park-tools control-row"
        role="group" aria-label="현재 그림의 선택 조작">
        <template v-if="step === 0">
          <button type="button" :aria-pressed="intro" @click="intro = !intro">사진 속 표시</button>
        </template>
        <template v-else-if="step === 2">
          <button type="button" :disabled="!view?.arrayReady" :aria-pressed="view?.photo ?? false" @click="controller?.compare()">사진 ↔ 숫자</button>
          <button type="button" :disabled="!view?.arrayReady" @click="controller?.fit()">전체 배열</button>
          <button type="button" :disabled="!view?.arrayReady" aria-label="배열 축소" @click="controller?.zoomStep(1/1.7)">−</button>
          <button type="button" :disabled="!view?.arrayReady" aria-label="배열 확대" @click="controller?.zoomStep(1.7)">+</button>
          <button v-for="(channel, index) in 'RGB'" :key="channel" type="button" :disabled="!view?.arrayReady"
            :aria-label="channel + ' 채널'" :aria-pressed="view?.band === index" @click="controller?.channel(index)">{{ channel }}</button>
        </template>
        <template v-else>
          <button type="button" :disabled="!view?.levelsReady" @click="controller?.blend()">{{ view?.split ? 'RGB 합성' : '채널 펼치기' }}</button>
          <button v-if="view?.split" type="button" :aria-pressed="view?.tint" @click="controller?.setTint(!view.tint)">채널색</button>
          <label v-else>밝기 <input type="range" min="0" max="100" :value="view?.brightness ?? 100" :disabled="!view?.levelsReady"
            @input="controller?.setBrightness(+$event.target.value)"> {{ view?.brightness ?? 100 }}%</label>
        </template>
      </div>
      <p class="park-credit"><a href="https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg" target="_blank" rel="noopener noreferrer">Central Park in Autumn · Paul Harrison</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · 확대·채널 분리</p>
    </div>
  </section>
</template>

<style scoped>
.park-lesson { display: grid; row-gap: 6px; font-size: 15px; font-variant-numeric: tabular-nums }
.park-visual { position: relative; min-width: 0; height: 324px }
.park-canvases, .park-canvases canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block }
.park-ink { pointer-events: none }
.park-array .park-input { touch-action: none; cursor: crosshair }
.park-array .park-input.drag { cursor: grabbing }
.park-wait, .park-still { position: absolute; inset: 0; display: grid; place-content: center; text-align: center }
.park-still img { width: auto; height: 185px; object-fit: contain; margin: auto }
.park-answer, .park-flow { position: absolute; left: 51%; right: 0; top: 50%; transform: translateY(-50%); display: grid; gap: 7px }
.park-answer { padding: 13px }
.park-answer strong { font-size: 17px }
.park-answer small, .park-flow small { color: var(--lecture-muted); font-size: 13px; line-height: 1.3 }
.park-flow .concept-cards { --columns: 1; list-style: none; padding: 0; margin: 0; gap: 4px }
.park-flow .concept-card { margin: 0; display: grid; grid-template-columns: 92px 1fr; align-items: center; padding: 5px 8px; font-size: 13px }
.park-flow .concept-card b { color: var(--lecture-accent) }
.park-flow .concept-card p { margin: 0 !important; font-size: 13px; letter-spacing: -.3px !important }
.park-meta { display: flex; align-items: center; justify-content: space-between; min-height: 34px; gap: 12px; color: var(--lecture-muted) }
.park-tools, .park-answer .control-row, .park-flow .control-row { gap: 6px }
.park-lesson .park-tools button { min-height: 29px; padding: 4px 9px; border-color: var(--lecture-line) }
.park-lesson .park-tools button[aria-pressed=true] { color: var(--lecture-accent); background: #edf6f3; border-color: #94beb7 }
.park-tools :is(button,label), .park-answer button, .park-flow button { font-size: 13px; letter-spacing: -.15px !important }
.park-tools label { display: flex; gap: 7px; align-items: center }
.park-tools input { width: 100px }
.park-lesson .park-credit { margin-left: auto; font-size: 10px; color: var(--lecture-muted); letter-spacing: normal !important }
.park-credit a { letter-spacing: normal !important; text-decoration: underline; text-underline-offset: 2px }
@media print {
  .park-lesson { display: block }
  .park-visual { height: 230px }
}
.park-visual:has(.park-still) { height: 230px }
</style>
