<script setup>
import { computed, onMounted, ref, shallowRef, watchEffect } from 'vue'
import { apple } from '../lesson/assets.js'
import { adjustBrightness, luma } from '../lesson/calculations.js'

const props = defineProps({ mode: { type: String, default: 'gray' } })
const gray = props.mode === 'gray'
const size = gray ? 6 : 1
const image = ref(null)
const grayImage = ref(null)
const pixels = shallowRef(null)
const failed = ref('')
const width = ref(gray ? 48 : 960)
const height = ref(gray ? 32 : 640)
const x = ref(0)
const y = ref(0)
const brightness = ref(1)
function reset() {
  x.value = gray ? 18 : Math.floor(width.value * 0.62)
  y.value = gray ? 10 : Math.floor(height.value * 0.35)
  brightness.value = 1
}
reset()

function readImage() {
  if (pixels.value || !image.value?.naturalWidth) return
  try {
    if (!gray) {
      width.value = image.value.naturalWidth
      height.value = image.value.naturalHeight
    }
    const canvas = document.createElement('canvas')
    canvas.width = width.value
    canvas.height = height.value
    const context = canvas.getContext('2d', { willReadFrequently: true })
    context.drawImage(image.value, 0, 0, canvas.width, canvas.height)
    pixels.value = context.getImageData(0, 0, canvas.width, canvas.height).data
    reset()
  } catch {
    failed.value = '사진의 픽셀을 읽을 수 없습니다.'
  }
}
onMounted(readImage)

function move(col, row) {
  x.value = Math.min(width.value - size, Math.max(0, col))
  y.value = Math.min(height.value - size, Math.max(0, row))
}

function choose(event) {
  if (!pixels.value || !event.detail) return
  const rect = (gray ? grayImage.value : image.value).getBoundingClientRect()
  const offset = gray ? 3 : 0
  move(Math.floor((event.clientX - rect.left) * width.value / rect.width) - offset,
    Math.floor((event.clientY - rect.top) * height.value / rect.height) - offset)
}

const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
function navigateImage(event) {
  const delta = directions[event.key]
  if (!delta) return
  event.preventDefault()
  move(x.value + delta[0], y.value + delta[1])
}

function rgbAt(col, row) {
  const offset = (row * width.value + col) * 4
  return pixels.value.slice(offset, offset + 3)
}

const colors = computed(() => pixels.value ? Array.from(rgbAt(x.value, y.value)) : [])
const channelNames = ['R · 빨강', 'G · 초록', 'B · 파랑']
const backgroundPoint = computed(() => ({
  x: Math.floor(width.value / 15),
  y: Math.floor(height.value / 10),
}))
const samples = computed(() => {
  if (gray || !pixels.value) return []
  const b = backgroundPoint.value
  return [
    { id: 'A', name: '선택한 점', x: x.value, y: y.value, rgb: colors.value },
    { id: 'B', name: '배경 기준', x: b.x, y: b.y, rgb: Array.from(rgbAt(b.x, b.y)) },
  ]
})
const sampleMarker = ({ x: col, y: row }) => ({
  left: `${(col + .5) / width.value * 100}%`,
  top: `${(row + .5) / height.value * 100}%`,
})
const luminance = computed(() => pixels.value && gray ? Array.from({length:width.value * height.value}, (_, i) => {
  const offset = i * 4
  return adjustBrightness(luma(...pixels.value.subarray(offset,offset+3)), brightness.value)
}) : [])
const grayValues = computed(() => luminance.value.length ? Array.from({length:size}, (_, row) =>
  luminance.value.slice((y.value+row)*width.value+x.value, (y.value+row)*width.value+x.value+size)) : [])
watchEffect(() => {
  if (!grayImage.value || !luminance.value.length) return
  const ctx = grayImage.value.getContext('2d')
  const frame = ctx.createImageData(width.value, height.value)
  luminance.value.forEach((value, i) => {
    frame.data[i*4] = frame.data[i*4+1] = frame.data[i*4+2] = value
    frame.data[i*4+3] = 255
  })
  ctx.putImageData(frame, 0, 0)
}, {flush: 'post'})
const marker = computed(() => ({
  left: `${(x.value + (gray ? 0 : 0.5)) / width.value * 100}%`,
  top: `${(y.value + (gray ? 0 : 0.5)) / height.value * 100}%`,
  width: gray ? `${size / width.value * 100}%` : undefined,
  height: gray ? `${size / height.value * 100}%` : undefined,
}))
</script>

<template>
  <div class="lecture-interaction pixel-lab" @keydown.esc.capture.prevent.stop="$event.target.blur()" @keydown.stop @touchstart.stop @touchend.stop>
    <figure>
      <button class="photo-picker" type="button" :aria-label="gray ? '사진에서 6×6 영역 선택' : '사진에서 RGB 픽셀 선택'" @click="choose" @keydown="navigateImage">
        <img v-show="!gray || !pixels" ref="image" :src="apple" alt="픽셀을 읽을 사과 사진" @load="readImage" @error="failed = '사과 사진을 불러오지 못했습니다.'">
        <canvas v-if="gray" v-show="pixels" ref="grayImage" width="48" height="32" data-gray-raster aria-hidden="true"/>
        <span v-if="gray && pixels" aria-hidden="true" class="photo-marker" :style="marker"/>
        <span v-for="sample in samples" :key="sample.id" aria-hidden="true" class="photo-marker point sample-marker"
          :data-sample-marker="sample.id" :style="sampleMarker(sample)">
          <span class="sample-letter">{{ sample.id }}</span>
        </span>
      </button>
      <figcaption>{{ gray ? '사진을 누르거나 방향키로 선택 영역을 이동합니다.' : '사진을 누르면 A만 이동합니다. B는 같은 위치에 있습니다.' }}</figcaption>
    </figure>
    <div v-if="pixels" class="pixel-details">
      <output v-if="gray" class="pixel-coordinate" :data-x="x" :data-y="y">x {{ x }}–{{ x + 5 }}, y {{ y }}–{{ y + 5 }}</output>
      <div v-if="gray" class="gray-pair">
        <div><h2>밝기값</h2><MatrixGrid :values="grayValues" label="6×6 밝기값" /></div>
        <div><h2>같은 값의 명암</h2><MatrixGrid :values="grayValues" label="6×6 명암" tones /></div>
      </div>
      <div v-else class="rgb-samples">
        <div v-for="sample in samples" :key="sample.id" class="rgb-sample" :data-rgb-sample="sample.id"
          :data-xy="`${sample.x},${sample.y}`" :data-rgb="sample.rgb.join(',')">
          <output class="rgb-label" :data-x="sample.x" :data-y="sample.y">
            <span class="rgb-label-name"><i class="rgb-swatch" :style="{ background: `rgb(${sample.rgb.join(',')})` }" aria-hidden="true"/>{{ sample.id }} · {{ sample.name }}</span>
            <small>x {{ sample.x }}, y {{ sample.y }}</small>
          </output>
          <div v-for="(name, i) in channelNames" :key="name" class="rgb-readout"><span>{{ name }}</span><b>{{ sample.rgb[i] }}</b></div>
        </div>
      </div>
      <div class="control-row pixel-controls">
        <label v-if="gray">밝기 {{ brightness.toFixed(1) }}× <input v-model.number="brightness" type="range" min="0.5" max="1.5" step="0.1"></label>
        <button type="button" @click="reset">초기화</button>
      </div>
      <p class="lab-note">{{ gray ? '48×32 축소 사진에서 8비트 밝기값을 계산합니다.' : `원본 사진 ${height}×${width}에서 읽은 RGB입니다.` }}</p>
    </div>
    <p v-else role="status">{{ failed || '픽셀을 읽는 중입니다.' }}</p>
  </div>
</template>

<style scoped>
.photo-picker canvas { display:block; width:100%; height:auto; border-radius:inherit; image-rendering:pixelated }
.sample-marker .sample-letter { position: absolute; bottom: calc(100% + 5px); left: 50%; transform: translateX(-50%); padding: 1px 5px; border-radius: 4px; background: #176858; color: white; font-size: 12px; font-weight: 750; line-height: 1.2 }
.sample-marker[data-sample-marker="B"] { outline-color: #31495a }
.sample-marker[data-sample-marker="B"] .sample-letter { top: calc(100% + 5px); bottom: auto; background: #31495a }
.rgb-samples { display: grid; gap: 10px }
.rgb-sample { display: grid; grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr)); gap: 8px; align-items: stretch }
.rgb-sample .rgb-readout { padding: 7px 4px; font-variant-numeric: tabular-nums }
.rgb-sample .rgb-readout span { font-size: 14px }
.rgb-sample .rgb-readout b { line-height: 1.14 }
.rgb-label { display: grid; align-content: center; gap: 4px; color: var(--lecture-ink); font-size: 14px; font-weight: 750 }
.rgb-label-name { display: flex; align-items: center; gap: 6px }
.rgb-label small { color: var(--lecture-muted); font-size: 12px; font-variant-numeric: tabular-nums }
.rgb-label .rgb-swatch { flex: none; display: inline-block; width: 23px; height: 23px; border-radius: 4px }
</style>
