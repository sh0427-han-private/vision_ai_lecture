<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { useLectureStep } from '../lesson/useLectureStep.js'
import { createParkRenderer, PARK_CROP } from '../lesson/park-renderer.js'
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
const questions = [
  '아까 초점을 맞춘 사람은 무엇을 하고 있나요? 어느 나무가 더 가까워 보이나요? 사진 한 장에서 읽은 단서를 떠올려 보세요.',
  '달리는 사람을 담은 부분을 확대했습니다. 가로 160칸, 세로 160칸입니다. 사진의 작은 칸 하나를 픽셀이라고 합니다.',
  '각 칸에 빨강의 세기만 숫자로 적었습니다. 이 수많은 숫자 중에 ‘사람’이나 ‘달린다’라는 뜻이 적힌 칸이 있을까요?',
  '한 픽셀에는 빨강(R)·초록(G)·파랑(B)의 세 값이 있습니다. 세 숫자가 함께 그 자리의 색을 정합니다.',
  '빨강·초록·파랑을 따로 펼쳤습니다. 점선은 같은 픽셀의 세 값을 잇습니다. 표 사이의 간격은 실제 거리를 뜻하지 않습니다.',
  '세 장을 다시 합치면 달리는 사람이 보입니다. 숫자에 적혀 있지 않은 행동을 우리는 어떻게 알아봤을까요?',
]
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
    controller.intro(true)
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
    <p class="park-bridge" aria-live="polite">{{ questions[step] }}</p>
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
      <template v-if="step === 5 && (showStatic || failed || (view?.levelsReady && !view.split))">
        <aside v-if="view?.redTile" class="park-numbers">
          <b>컴퓨터가 받은 입력</b>
          <strong>숫자 {{ (PARK_CROP.n ** 2 * 3).toLocaleString('en-US') }}개</strong>
          <span>160 × 160픽셀 × RGB 세 값</span>
          <div class="red-tile" aria-label="앞서 본 빨강 채널의 실제 픽셀 값 25개">
            <span v-for="(v,i) in view.redTile" :key="i">{{ v }}</span>
          </div>
          <small>빨강(R) 배열에서 꺼낸 5 × 5칸</small>
        </aside>
        <div class="park-conclusion">
          <p><b>사람이 읽은 장면</b>파란 옷을 입은 사람이 달린다.</p>
          <p><b>Vision AI의 연구 질문</b>옷이 달라도 달리는 사람을 알아보고, 같은 옷을 입어도 걷기와 달리기를 구별하려면 픽셀 숫자에서 어떤 단서를 찾아야 할까요?</p>
        </div>
      </template>
    </div>

    <output v-if="step >= 3 && step <= 5 && view" id="park-selected-rgb" class="sr-only">
      선택한 픽셀: x {{ view.xy[0] }}, y {{ view.xy[1] }},
      R {{ view.rgb[0] }}, G {{ view.rgb[1] }}, B {{ view.rgb[2] }}
    </output>

    <div class="park-meta">
      <p class="park-credit"><a href="https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg" target="_blank" rel="noopener noreferrer">Central Park in Autumn · Paul Harrison</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · 확대·채널 분리</p>
    </div>
  </section>
</template>

<style scoped>
.park-lesson .park-bridge { color: var(--lecture-muted); font-size: 16px; line-height: 1.38; }
.park-lesson { display: grid; row-gap: 4px; font-size: 15px; font-variant-numeric: tabular-nums }
.park-visual { position: relative; min-width: 0; height: 324px }
.park-canvases, .park-canvases canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block }
.park-ink { pointer-events: none }
.park-array .park-input { touch-action: none; cursor: crosshair }
.park-array .park-input.drag { cursor: grabbing }
.park-wait, .park-still { position: absolute; inset: 0; display: grid; place-content: center; text-align: center }
.park-still img { width: auto; height: 185px; object-fit: contain; margin: auto }
.park-meta { display: flex; align-items: center; justify-content: space-between; min-height: 15px; gap: 12px; color: var(--lecture-muted) }
.park-numbers { position: absolute; top: 50%; transform: translateY(-50%); left: 1%; width: 26%; display: grid; justify-items: center; gap: 2px; font-size: 15px; color: var(--lecture-muted); }
.park-numbers b { color: var(--lecture-accent); }
.park-numbers strong { font-size: 22px; color: var(--lecture-ink); }
.park-numbers small { font-size: 13px; }
.red-tile { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1px; background: #d6b9b6; border: 1px solid #d6b9b6; margin-block: 9px 4px; }
.red-tile span { background: #fff6f3; color: #8f3226; width: 33px; line-height: 26px; text-align: center; font-weight: 650; font-size: 14px; }
.park-lesson .park-conclusion { position: absolute; top: 50%; left: 71%; right: 1%; transform: translateY(-50%); display: grid; gap: 14px; color: var(--lecture-ink); text-wrap: pretty }
.park-lesson .park-conclusion p { font-size: 16px; line-height: 1.38; }
.park-conclusion b { display: block; margin-bottom: 2px; font-size: 15px; color: var(--lecture-accent); }
.park-lesson .park-conclusion p:last-child { border-top: 2px solid #8ab7b1; padding-top: 10px; font-weight: 650; }
.park-lesson .park-credit { flex: none; margin-left: auto; font-size: 10px; color: var(--lecture-muted); letter-spacing: normal !important }
.park-credit a { letter-spacing: normal !important; text-decoration: underline; text-underline-offset: 2px }
@media print {
  .park-lesson { display: block }
  .park-visual { height: 230px }
}
.park-visual:has(.park-still) { height: 230px }
</style>
