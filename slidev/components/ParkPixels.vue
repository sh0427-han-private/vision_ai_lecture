<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { useLectureStep } from '../lesson/useLectureStep.js'
import { createParkRenderer } from '../lesson/park-renderer.js'
import photoUrl from '../figures/park-1280.png?url'

const step = useLectureStep(5)
const { $page, $renderContext } = useSlideContext()
const { currentSlideNo, isPrintMode, queryClicks } = useNav()
const showStatic = computed(() => !['slide', 'presenter'].includes($renderContext.value) || isPrintMode.value)
const active = computed(() => !showStatic.value && currentSlideNo.value === $page.value)
// Clamp the route as well as the picture. Otherwise Back from an old
// clicks=6 or 7 URL first counts down through a now-invisible scene.
watch([active, queryClicks], ([shown, click]) => {
  if (shown && click > 5) queryClicks.value = 5
}, { immediate: true })
const sceneDescriptions = [
  '공원 사진의 장면, 사람과 자전거, 행동과 앞뒤',
  '달리는 사람을 중심으로 원본 160×160 영역 확대',
  '원본 160×160 픽셀의 숫자 배열과 동일한 40×40 영역 확대',
  '같은 픽셀에 담긴 R·G·B의 세 값',
  '동일한 픽셀 위치를 보여주는 빨강·초록·파랑 채널',
  '같은 픽셀의 RGB를 합친 원본 160×160 색',
]
const host = ref()
const paper = ref()
const canvas = ref()
const ink = ref()
const view = shallowRef(null)
const failed = ref(false)
const intro = ref(true)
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
      <p v-if="step === 5 && (showStatic || failed || (view?.levelsReady && !view.split))" class="park-conclusion">
        사람은 장면을 바로 알아보지만, 모델이 처음 받는 건 픽셀 숫자예요.
        숫자에서 의미 있는 단서를 찾아야 합니다.
      </p>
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
.park-meta { display: flex; align-items: center; justify-content: space-between; min-height: 34px; gap: 12px; color: var(--lecture-muted) }
.park-tools { gap: 6px; flex: none }
.park-lesson .park-tools button { min-height: 29px; padding: 4px 9px; border-color: var(--lecture-line) }
.park-lesson .park-tools button[aria-pressed=true] { color: var(--lecture-accent); background: #edf6f3; border-color: #94beb7 }
.park-tools :is(button,label) { font-size: 13px; letter-spacing: -.15px !important }
.park-tools label { display: flex; gap: 7px; align-items: center }
.park-tools input { width: 100px }
.park-lesson .park-conclusion { position: absolute; top: 50%; left: 71%; right: 1%; transform: translateY(-50%); border-left: 3px solid #b9d6d2; padding-left: 13px; font-size: 18px; line-height: 1.38; font-weight: 690; color: var(--lecture-ink); text-wrap: pretty }
.park-lesson .park-credit { flex: none; margin-left: auto; font-size: 10px; color: var(--lecture-muted); letter-spacing: normal !important }
.park-credit a { letter-spacing: normal !important; text-decoration: underline; text-underline-offset: 2px }
@media print {
  .park-lesson { display: block }
  .park-visual { height: 230px }
}
.park-visual:has(.park-still) { height: 230px }
</style>
