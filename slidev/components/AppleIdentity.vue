<script setup>
import { onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
import { dimPixel } from '../lesson/brown.js'

const conditions = [
  ['원본', '노란 원 안의 반점 색'],
  ['밝기 48%로 낮추기', '같은 반점의 세 값이 모두 감소'],
  ['일부 가리기', '같은 자리에 가림판의 색이 기록됨'],
]
const canvases = []
const readings = ref([])
const failed = ref(false)
const x = 589, y = 224
const width = 960, height = 640

onMounted(async () => {
  const photo = new Image()
  photo.src = apple
  try {
    await photo.decode()
    // Use the same pixel and rounding as P10 and P16. Read back the displayed
    // image before the yellow marker is drawn over it by CSS.
    const levels = dimPixel(Array.from({ length: 256 }, (_, i) => i))
    readings.value = conditions.map((_, i) => {
      const ctx = canvases[i].getContext('2d')
      ctx.drawImage(photo, 0, 0, width, height)
      if (i === 1) {
        const frame = ctx.getImageData(0, 0, width, height)
        for (let p = 0; p < frame.data.length; p += 4) {
          for (let c = p; c < p + 3; c++) frame.data[c] = levels[frame.data[c]]
        }
        ctx.putImageData(frame, 0, 0)
      }
      if (i === 2) {
        ctx.fillStyle = '#4d677a'
        ctx.fillRect(530, 0, 175, 355)
      }
      return Array.from(ctx.getImageData(x, y, 1, 1).data.slice(0, 3))
    })
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <p v-if="failed" role="alert">사과 사진을 불러올 수 없습니다.</p>
  <section v-else class="identity" aria-label="같은 사과 사진의 밝기와 가림을 바꾼 모의 비교">
    <p class="key"><b>픽셀 값이 똑같아야 사과라고 판단하면 같은 사과도 놓칩니다.</b> 노란 원 안의 RGB 값을 비교해 보세요.</p>
    <figure v-for="([title, caption], i) in conditions" :key="title">
      <h2>{{ title }}</h2>
      <div class="photo">
        <canvas :ref="el => canvases[i] = el" :width="width" :height="height" role="img" :aria-label="title + ' · ' + caption" />
        <i :style="{ left: (x + .5) / width * 100 + '%', top: (y + .5) / height * 100 + '%' }"></i>
      </div>
      <div v-if="readings[i]" class="rgb" data-apple-rgb>
        <span v-for="(value, c) in readings[i]" :key="c">
          <b>{{ 'RGB'[c] }}</b>
          <em><i :style="{ width: value / 255 * 100 + '%' }"></i></em>
          <strong>{{ value }}</strong>
        </span>
      </div>
      <figcaption>{{ caption }}</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.identity { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px 16px; }
.key { grid-column: 1 / -1; font-size: 16px; color: var(--lecture-muted); }
.key b { color: var(--lecture-accent); margin-right: 6px; }
.identity figure { border-top: 3px solid #608da2; text-align: center; }
.identity h2 { font-size: 19px; line-height: 36px; }
.photo { position: relative; }
.photo canvas { display: block; width: 100%; height: auto; }
.photo i { position: absolute; width: 15px; height: 15px; border-radius: 50%; border: 2px solid #ffeb85; box-shadow: 0 0 0 1px #392b13; transform: translate(-50%, -50%); }
.rgb { margin: 7px 6px; display: grid; gap: 2px; }
.rgb span { display: grid; grid-template-columns: 20px 1fr 34px; gap: 7px; align-items: center; font-size: 15px; line-height: 18px; font-variant-numeric: tabular-nums; }
.rgb strong { text-align: right; }
.rgb em { background: #e7edf1; height: 8px; }
.rgb i { display: block; height: 100%; background: #b54741; }
.rgb span:nth-child(2) i { background: #247652; }
.rgb span:nth-child(3) i { background: #2c6b9a; }
.identity figcaption { font-size: 15px; font-weight: 600; color: var(--lecture-ink); }
</style>
