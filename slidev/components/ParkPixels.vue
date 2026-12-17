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
const steps = [
  ['장면', '사람은 누가 어디에 있고 무엇을 하는지 바로 알아봅니다.'],
  ['확대', '달리는 사람 쪽으로 다가가 원본의 160×160픽셀을 봅니다.'],
  ['숫자 배열', '160×160 전체를 숫자로 바꾼 뒤, 같은 배열의 40×40 영역으로 자동 확대합니다.'],
  ['RGB 값', '픽셀 하나에 빨강·초록·파랑 세 값이 기록되어 있습니다.'],
  ['3채널', 'R·G·B를 각 장으로 펼쳐도 같은 픽셀의 위치는 그대로입니다.'],
  ['색 합성', '같은 위치의 R·G·B를 다시 합치면 원본 160×160의 색이 돌아옵니다.'],
  ['다른 질문', '같은 사진에서도 장면의 이름과 물체의 위치는 서로 다른 답입니다.'],
  ['모델의 답', 'RGB는 색을 담지만 ‘사람’이라는 이름은 담지 않습니다. 모델은 수치에서 배운 패턴으로 답을 예측합니다.'],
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
const colors = ['#a53033', '#166948', '#15599c']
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

const arrayNote = computed(() => {
  if (view.value?.photo) return '사진 · 같은 위치와 배율'
  if (!view.value?.region) return ''
  const [, , columns, rows] = view.value.region
  return 'RGB'[view.value.band] + ' · ' + (columns === 160 && rows === 160
    ? '원본 160×160 전체 배열'
    : '원본 160×160 중 현재 ' + columns + '×' + rows + '칸') +
    (view.value.auto ? ' · 40×40까지 자동 확대' : '')
})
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
    <ol v-if="!showStatic" class="park-steps" aria-label="장면을 숫자로 읽는 순서">
      <li v-for="([label], index) in steps" :key="label" :aria-current="step === index ? 'step' : undefined">
        <b>{{ index + 1 }}</b> {{ label }}
      </li>
    </ol>
    <p v-if="!showStatic" id="park-scene-description" class="park-explanation">{{ steps[step][1] }}</p>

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
          aria-label="사진과 RGB 픽셀 시각화" aria-describedby="park-scene-description" @keydown="visualKeys" />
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
        <p>색과 모양, 위치는 물체를 구별하는 단서입니다.</p>
        <small>설명용 표시 · 사진 한 장에서 정확한 거리나 동작을 판단하는 것은 별도 문제입니다.</small>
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
        <small>{{ flowType === 'infer' ? '설명용 예시 · 실제 추론 아님. 뒤에서 CNN이 어떤 숫자 패턴을 찾는지 봅니다.' : '사진 한 장만으로 학습하는 것은 아닙니다.' }}</small>
      </div>
    </div>

    <div v-if="!showStatic" class="park-tools" role="group" aria-label="현재 장면의 선택 조작">
      <template v-if="step === 0">
        <div class="control-row">
          <button type="button" :aria-pressed="intro" @click="intro = !intro">장면 설명</button>
          <span>{{ view?.cue || '사진 입력 · 1,280×853×3' }}</span>
        </div>
      </template>
      <template v-else-if="step === 1">
        <span>{{ view?.travelling ? '달리는 사람 쪽으로 확대 중' : '달리는 사람 · 원본 160×160 영역' }}</span>
      </template>
      <template v-else-if="step === 2">
        <div class="control-row">
          <button type="button" :disabled="!view?.arrayReady" :aria-pressed="view?.photo ?? false" @click="controller?.compare()">사진 ↔ 숫자</button>
          <button type="button" :disabled="!view?.arrayReady" @click="controller?.fit()">전체 배열</button>
          <button type="button" :disabled="!view?.arrayReady" aria-label="배열 축소" @click="controller?.zoomStep(1/1.7)">−</button>
          <button type="button" :disabled="!view?.arrayReady" aria-label="배열 확대" @click="controller?.zoomStep(1.7)">+</button>
          <button v-for="(channel, index) in 'RGB'" :key="channel" type="button" :disabled="!view?.arrayReady"
            :aria-label="channel + ' 채널'" :aria-pressed="view?.band === index" @click="controller?.channel(index)">{{ channel }}</button>
        </div>
        <span>{{ arrayNote }}</span>
      </template>
      <template v-else-if="step <= 5">
        <output v-if="view" class="park-values" aria-label="고른 픽셀의 RGB 값">
          x {{ view.xy[0] }} · y {{ view.xy[1] }}
          <strong v-for="(value, index) in view.rgb" :key="index" :style="{ color: colors[index] }">{{ 'RGB'[index] }} {{ value }}</strong>
        </output>
        <div v-if="step === 5" class="control-row">
          <button type="button" :disabled="!view?.levelsReady" @click="controller?.blend()">{{ view?.split ? 'RGB 합성' : '채널 펼치기' }}</button>
          <button v-if="view?.split" type="button" :aria-pressed="view?.tint" @click="controller?.setTint(!view.tint)">채널색</button>
          <label v-else>밝기 <input type="range" min="0" max="100" :value="view?.brightness ?? 100" :disabled="!view?.levelsReady"
            @input="controller?.setBrightness(+$event.target.value)"> {{ view?.brightness ?? 100 }}%</label>
        </div>
      </template>
    </div>
    <p class="park-credit"><a href="https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg" target="_blank" rel="noopener noreferrer">Central Park in Autumn · Paul Harrison</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · 확대·채널 분리</p>
  </section>
</template>

<style scoped>
.park-lesson { display: grid; grid-template-rows: 30px 24px 224px 36px 16px; gap: 4px; font-size: 15px; font-variant-numeric: tabular-nums }
.park-steps { display: flex; align-items: center; list-style: none; margin: 0; padding: 0; gap: 7px }
.park-steps li { margin: 0; display: flex; align-items: center; gap: 5px; color: var(--lecture-muted); font-weight: 600; white-space: nowrap; letter-spacing: -.45px !important }
.park-steps li:not(:last-child) { flex: 1 }
.park-steps li:not(:last-child)::after { content: ''; flex: 1; border-top: 1px solid #bed0da; min-width: 5px; margin: 0 4px }
.park-steps li b { display: grid; place-items: center; width: 23px; height: 23px; border-radius: 50%; background: #edf2f8 }
.park-steps li[aria-current] { color: var(--lecture-blue); font-weight: 800 }
.park-steps li[aria-current] b { color: white; background: var(--lecture-blue) }
.park-lesson .park-explanation { color: var(--lecture-ink); font-size: 15px; font-weight: 650; letter-spacing: -.4px !important }
.park-visual { position: relative; min-width: 0 }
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
.park-tools { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 34px; color: var(--lecture-muted); font-size: 13px }
.park-tools .control-row, .park-answer .control-row, .park-flow .control-row { gap: 6px }
.park-tools :is(button,label), .park-answer button, .park-flow button { font-size: 13px; letter-spacing: -.15px !important }
.park-tools label { display: flex; gap: 7px; align-items: center }
.park-tools input { width: 100px }
.park-values { display: flex; align-items: baseline; gap: 12px; font-family: ui-monospace, monospace }
.park-lesson .park-credit { font-size: 11px; color: var(--lecture-muted); letter-spacing: normal !important }
.park-credit a { letter-spacing: normal !important; text-decoration: underline; text-underline-offset: 2px }
@media print {
  .park-lesson { display: block }
  .park-visual { height: 230px }
}
.park-lesson:has(.park-still):not(:has(.park-steps)) { display: block }
.park-lesson:has(.park-still):not(:has(.park-steps)) .park-visual { height: 230px }
</style>
