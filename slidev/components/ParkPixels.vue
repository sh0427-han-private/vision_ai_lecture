<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import park from '../figures/park-1280.png?url'
import { patchAt } from '../lesson/park.js'

const { $clicks } = useSlideContext()
const { currentSlideNo, go, isPrintMode } = useNav()
const phase = computed(() => isPrintMode.value ? 2 : Math.min(2, $clicks.value))
const width = 1280
const height = 853
const x = ref(938)
const y = ref(600)
const channel = ref(0)
const image = ref()
const planes = []
const raw = shallowRef()
const failure = ref('')
const positioned = ref(false)
const colors = ['빨강', '초록', '파랑']
const marker = computed(() => ({
  left: (x.value + 0.5) / width * 100 + '%',
  top: (y.value + 0.5) / height * 100 + '%',
}))
const cells = computed(() => raw.value ? patchAt(raw.value, width, height, x.value, y.value,
  phase.value === 1 ? 7 : 3, phase.value === 1 ? 5 : 3) : [])
const chosen = cell => cell.x === x.value && cell.y === y.value
const selected = computed(() => cells.value.find(chosen))

// Always paint the local photo first. No WebGL, global events or animation
// loop. Read once at native resolution, even on a scaled presentation canvas.
function read() {
  if (raw.value || !image.value?.naturalWidth || !planes[2]) return
  try {
    if (image.value.naturalWidth !== width || image.value.naturalHeight !== height)
      throw new Error('Unexpected raster size')
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(image.value, 0, 0)
    const pixels = ctx.getImageData(0, 0, width, height).data
    const layer = ctx.createImageData(width, height)
    for (let band = 0; band < 3; band++) {
      for (let i = 0; i < pixels.length; i += 4) {
        layer.data[i] = layer.data[i + 1] = layer.data[i + 2] = pixels[i + band]
        layer.data[i + 3] = 255
      }
      planes[band].getContext('2d').putImageData(layer, 0, 0)
    }
    raw.value = pixels
  } catch {
    failure.value = '픽셀을 읽지 못했습니다. 저장한 HTML 파일을 브라우저에서 다시 열어 주세요.'
  }
}
onMounted(read)

function move(col, row) {
  x.value = Math.max(0, Math.min(width - 1, col))
  y.value = Math.max(0, Math.min(height - 1, row))
}
function pick(event) {
  if (!raw.value) return
  event.currentTarget.focus({ preventScroll: true })
  if (event.detail) {
    const rect = event.currentTarget.getBoundingClientRect()
    move(Math.floor((event.clientX - rect.left) / rect.width * width),
      Math.floor((event.clientY - rect.top) / rect.height * height))
  }
  if (!phase.value) go(currentSlideNo.value, 1)
}
const offset = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
function navigate(event) {
  const delta = offset[event.key]
  if (!delta) return
  event.preventDefault()
  move(x.value + delta[0], y.value + delta[1])
  if (!phase.value) go(currentSlideNo.value, 1)
}
</script>

<template>
  <section class="lecture-interaction park" :data-phase="phase"
    @click.stop @touchstart.stop @touchend.stop @wheel.stop @keydown.esc.capture.prevent.stop="$event.target.blur()">
    <figure>
      <div class="scene" :class="{ separated: phase === 1 && raw }">
        <button type="button" class="plane" aria-label="공원 사진에서 픽셀 선택. 방향키로 한 칸 이동, Esc로 선택 종료."
          @click="pick" @keydown.stop="navigate" @focus="positioned = true" @blur="positioned = false">
          <img ref="image" :src="park" alt="센트럴 파크의 가을 풍경. 나무 사이로 사람과 자전거가 지나갑니다."
            :width="width" :height="height" @load="read" @error="failure = '공원 사진을 열 수 없습니다.'">
          <canvas v-for="(band,i) in colors" :key="band" :ref="el => planes[i] = el" :width="width" :height="height"
            :data-layer="(i - channel + 3) % 3" aria-hidden="true" />
          <span v-if="phase && raw" class="reticle" :style="marker" />
        </button>
      </div>
      <figcaption>
        <a href="https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg" target="_blank" rel="noopener">Central Park in Autumn · Paul Harrison</a>
        · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>
        · 미리보기 변환
      </figcaption>
    </figure>

    <div class="readout">
      <nav class="control-row" aria-label="사진에서 숫자로">
        <button v-for="(label,i) in ['사진', '전체 배열', '한 픽셀']" :key="label" type="button" :aria-pressed="phase === i"
          @click="go(currentSlideNo, i)" @keydown.space.stop>{{ i+1 }} · {{ label }}</button>
      </nav>
      <p v-if="failure" role="alert">{{ failure }}</p>
      <div v-else-if="!phase" class="scene-question">
        <h2>공원 길에 누가 보이나요?</h2>
        <p>사람과 자전거를 찾아보세요.</p>
        <p>사진의 한 점을 고르면 그곳의 숫자가 보입니다.</p>
        <strong>가로 1,280 × 세로 853 픽셀</strong>
      </div>
      <p v-else-if="!raw" role="status">사진의 색을 읽고 있습니다.</p>
      <template v-else>
        <div v-if="phase === 1" class="control-row bands">
          <button v-for="(label,i) in colors" :key="label" type="button" :aria-pressed="channel === i"
            @click="channel = i" @keydown.space.stop>{{ 'RGB'[i] }}</button>
          <span>{{ colors[channel] }}의 세기를 명암으로 표시</span>
        </div>
        <output v-else class="reading" :data-x="x" :data-y="y" aria-live="polite">
          <i :style="{ background: 'rgb(' + selected.rgb.join(',') + ')' }" />
          <strong v-for="(value,i) in selected.rgb" :key="i">{{ 'RGB'[i] }} {{ value }}</strong>
        </output>
        <div class="origin">
          <b>x {{ x }} · y {{ y }}</b>
          {{ phase === 1 ? '전체 1,280×853 중 7×5 확대' : '이웃 3×3 · 왼쪽부터 R, G, B' }}
        </div>
        <div class="sample" :class="{ triples: phase === 2 }">
          <span v-for="p in cells" :key="p.y * width + p.x" :data-x="p.x" :data-y="p.y"
            :class="{ chosen: chosen(p) }">
            <i v-if="phase === 2" :style="{ background: 'rgb(' + p.rgb.join(',') + ')' }" />
            {{ phase === 1 ? p.rgb[channel] : p.rgb.join(' · ') }}
          </span>
        </div>
        <p v-if="positioned" class="hint">방향키로 한 칸 이동 · Esc로 선택 종료</p>
        <p v-else-if="phase === 2" class="hint">픽셀에는 ‘자전거’라는 이름이 없습니다.<br>모델은 숫자의 패턴에서 단서를 찾습니다.</p>
        <p v-else class="hint">사진에서 다른 점을 골라 비교해 보세요.</p>
      </template>
    </div>
  </section>
</template>

<style scoped>
.park { display:grid; grid-template-columns:438px 1fr; align-items:center; gap:31px; font-variant-numeric:tabular-nums }
.park figure { width:438px; text-align:center }
.park figcaption { font-size:11px; letter-spacing:-.1px !important }
.park figcaption a { color:var(--lecture-muted); letter-spacing:inherit !important }
.scene { position:relative; height:292px; display:grid; align-items:end; justify-items:start }
.plane { display:block; width:100%; aspect-ratio:1280/853; position:relative; cursor:crosshair; padding:0; border:0; background:#edf4f4; touch-action:manipulation }
.plane img, .plane canvas { position:absolute; inset:0; display:block; width:100%; height:100%; border-radius:4px; pointer-events:none }
.plane canvas { visibility:hidden }
.separated .plane { width:88% }
.separated canvas { visibility:visible; box-shadow:0 2px 7px #13294544; border:1px solid white }
.separated canvas[data-layer="0"] { z-index:3; border:0 }
.separated canvas[data-layer="1"] { transform:perspective(850px) translate3d(28px,-20px,-18px) rotateY(-3deg); z-index:2 }
.separated canvas[data-layer="2"] { transform:perspective(850px) translate3d(56px,-40px,-36px) rotateY(-6deg); z-index:1 }
.reticle { position:absolute; z-index:4; transform:translate(-50%,-50%); border:3px solid #ffe979; box-shadow:0 0 0 2px #142a47,inset 0 0 0 1px #142a47; height:17px; width:17px; border-radius:50%; pointer-events:none }
.readout { display:grid; align-content:start; gap:10px; height:311px }
.readout nav { display:grid; grid-template-columns:1fr 1.2fr 1fr; font-size:15px }
.scene-question { align-self:center; margin-top:44px; display:grid; gap:6px; color:var(--lecture-muted); font-size:17px }
.park .scene-question h2 { font-size:24px }
.scene-question strong { margin-top:24px; color:var(--lecture-accent); font-size:18px }
.reading, .bands { display:flex; height:34px; align-items:center; gap:12px }
.bands button { min-width:39px }
.bands span { font-size:14px; color:var(--lecture-muted) }
.reading strong { font-size:20px }
.reading i { width:34px; height:32px; border:1px solid var(--lecture-line); border-radius:4px }
.origin { display:flex; justify-content:space-between; color:var(--lecture-muted); font-size:15px }
.origin b { color:var(--lecture-accent) }
.sample { display:grid; grid-template-columns:repeat(7,1fr); height:153px; gap:3px; text-align:center; font-size:16px; line-height:1; font-weight:600 }
.sample.triples { grid-template-columns:repeat(3,1fr); gap:5px; font-size:15px }
.sample span { display:grid; align-content:center; gap:4px; background:#eef4fa; border-radius:3px }
.sample span i { display:block; height:8px; width:80%; margin:auto }
.sample span.chosen { background:var(--lecture-ink); color:white; outline:2px solid #d7a519 }
.park .hint { color:var(--lecture-accent); font-size:14px; font-weight:650 }
@media (prefers-reduced-motion:no-preference) and (orientation:landscape) {
  .plane, .plane canvas { transition:transform .35s }
  .separated canvas { animation:unstack .4s ease-out }
  @keyframes unstack { from { transform:none } }
}
@media (orientation:portrait), (prefers-reduced-motion:reduce) {
  .separated canvas:not([data-layer="0"]) { visibility:hidden }
  .separated .plane { width:100% }
}
</style>
