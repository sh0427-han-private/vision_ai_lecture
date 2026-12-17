<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import park from '../figures/park-1280.png?url'
import parkMarkup from '../lesson/park-vision.txt?url'

const { $clicks, $page, $renderContext } = useSlideContext()
const nav = useNav()
const active = computed(() => ['slide', 'presenter'].includes($renderContext.value)
  && nav.currentSlideNo.value === $page.value && !nav.isPrintMode.value)
const staticFigure = computed(() => !['slide', 'presenter'].includes($renderContext.value) || nav.isPrintMode.value)
const phase = computed(() => Math.min(7, Math.max(0, $clicks.value)))
const frame = ref()
const source = ref('')
const ready = ref(false)
const failed = ref(false)
const poster = ref('')
const protocol = 'lecture-park-v14'
let loadPromise
let activation = 0
let stop

function dataUrl(blob) {
  return new Promise((resolve, reject) => {
    const file = new FileReader()
    file.onload = () => resolve(file.result)
    file.onerror = () => reject(file.error)
    file.readAsDataURL(blob)
  })
}
function getLesson() {
  if (!loadPromise) {
    loadPromise = Promise.all([
      fetch(parkMarkup).then(response => {
        if (!response.ok) throw new Error('Park lesson unavailable')
        return response.text()
      }),
      fetch(park).then(response => {
        if (!response.ok) throw new Error('Park photo unavailable')
        return response.blob()
      }).then(dataUrl).then(photo => {
        if (!/^data:image\/png;base64,[a-zA-Z0-9+/=]+$/.test(photo))
          throw new Error('Unexpected park photo format')
        poster.value = photo
        return photo
      }),
    ]).catch(error => {
      loadPromise = undefined
      throw error
    })
  }
  return loadPromise
}
async function activate(open) {
  const ticket = ++activation
  source.value = ''
  ready.value = false
  failed.value = false
  if (!open) return
  try {
    const [html, photo] = await getLesson()
    if (ticket !== activation || !active.value) return
    source.value = html
      .replace('__LECTURE_PARK_PNG__', photo)
      .replace('__LECTURE_PARENT_ORIGIN__', window.location.origin)
      .replace('__LECTURE_INITIAL_PHASE__', String(phase.value))
  } catch {
    if (ticket === activation) failed.value = true
  }
}
function sync() {
  if (!active.value || !ready.value) return
  // The sandbox gives srcdoc an opaque origin; target this WindowProxy only.
  frame.value?.contentWindow?.postMessage({ protocol, type: 'chapter', chapter: phase.value }, '*')
}
function fromFrame(event) {
  if (!active.value || !frame.value || event.origin !== 'null' || event.source !== frame.value?.contentWindow) return
  const message = event.data
  if (message?.protocol !== protocol) return
  if (message.type === 'ready') {
    ready.value = true
    sync()
  } else if (message.type === 'failed') {
    failed.value = true
  } else if (ready.value && message.type === 'nav') {
    if (message.delta === 1) nav.next()
    else if (message.delta === -1) nav.prev()
  } else if (message.type === 'escape') {
    frame.value.blur()
  }
}

onMounted(() => {
  window.addEventListener('message', fromFrame)
  stop = watch(active, activate, { immediate: true })
})
watch(phase, sync, { flush: 'post' })
onBeforeUnmount(() => {
  ++activation
  stop?.()
  window.removeEventListener('message', fromFrame)
})
</script>

<template>
  <figure class="park-vision" aria-label="공원 사진을 픽셀 숫자로 읽는 3D 시연">
    <div class="park-stage" :data-phase="phase">
      <section v-if="staticFigure || !source || failed" class="park-fallback">
        <img v-if="poster || staticFigure || failed" :src="poster || park" width="1280" height="853"
          alt="가을 공원에서 달리는 사람과 자전거를 타는 사람">
        <p v-if="failed" role="status">사진 시연을 열 수 없습니다. 한 픽셀에는 빨강·초록·파랑 값이 기록됩니다.</p>
        <p v-else-if="staticFigure">장면 → 원본 160 × 160 배열 → 한 픽셀의 RGB 값 → 3채널 분리 → RGB 합성</p>
        <p v-else-if="active && !source" role="status">사진과 픽셀을 준비하는 중입니다.</p>
      </section>
      <iframe v-else-if="active" ref="frame" :srcdoc="source" sandbox="allow-scripts"
        title="장면을 이해하는 Vision AI · 사진에서 픽셀, RGB, 모델까지" />
    </div>
    <figcaption class="park-source">
      <span><a href="https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg" target="_blank" rel="noopener noreferrer">Central Park in Autumn · Paul Harrison</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · 확대·채널 분리</span>
      <span v-if="active">→ / Space / 다음 · {{ phase + 1 }} / 8</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.park-stage { position: relative; width: 100%; height: 324px; background: #f5f9fe; border: 1px solid var(--lecture-line); border-radius: 7px; overflow: hidden }
.park-stage iframe { display: block; width: 100%; height: 100%; border: 0 }
.park-stage iframe:focus-visible { outline: 2px solid var(--lecture-blue); outline-offset: -2px }
.park-fallback { display: grid; align-content: center; justify-items: center; gap: 6px; height: 100%; padding: 10px; color: var(--lecture-muted); font-size: 14px }
.park-fallback img { object-fit: contain; width: 100%; height: 250px }
.park-source { display: flex; justify-content: space-between; gap: 10px; font-size: 12px !important; font-weight: 600; letter-spacing: normal !important }
.park-source a { letter-spacing: normal !important; text-decoration: underline; text-underline-offset: 2px }
</style>
