<script setup>
import { onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
import { dimPixel, noisyPixel } from '../lesson/brown.js'

const examples = [
  ['기준 사진', '반점 한 점의 원래 색', rgb => rgb],
  ['조명 변화 모사', '전체 밝기를 0.48배로', dimPixel],
  ['센서 잡음 모사', '픽셀마다 밝기를 다르게 ±48 이내', noisyPixel],
]
const samples = ref([])
const images = []
const failed = ref(false)
onMounted(async () => {
  const photo = new Image()
  photo.src = apple
  try {
    await photo.decode()
    // An odd-sized crop centers the exact source pixel used in P15–16.
    const width = 205, height = 143
    const first = document.createElement('canvas')
    first.width = width
    first.height = height
    const ctx = first.getContext('2d')
    ctx.drawImage(photo, 487, 153, width, height, 0, 0, width, height)
    const source = ctx.getImageData(0, 0, width, height)
    const center = 4 * Math.floor(width * height / 2)
    samples.value = examples.map(([, , transform], i) => {
      const image = new ImageData(width, height)
      for (let p = 0; p < source.data.length; p += 4) {
        const rgb = Array.from(source.data.subarray(p, p + 3))
        image.data.set(transform(rgb, p / 4), p)
        image.data[p + 3] = 255
      }
      images[i]?.getContext('2d').putImageData(image, 0, 0)
      return Array.from(image.data.slice(center, center + 3))
    })
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <p v-if="failed" role="alert">사과 사진을 불러올 수 없습니다.</p>
  <div v-else class="spot-check">
    <figure v-for="([name, caption], i) in examples" :key="name">
      <h2>{{ name }}</h2>
      <div class="patch">
        <canvas :ref="el => images[i] = el" width="205" height="143" role="img" :aria-label="name + '의 같은 반점 확대'" />
      </div>
      <figcaption>{{ caption }}</figcaption>
      <strong v-if="samples[i]" data-spot-rgb>RGB　{{ samples[i].join(' · ') }}</strong>
    </figure>
  </div>
</template>

<style scoped>
.spot-check { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; text-align:center; }
.spot-check figure { border-top:3px solid #6b98ad; background:var(--lecture-surface); padding:12px; }
.patch { position:relative; margin:10px 0; }
.patch::after { content:''; position:absolute; inset:0; margin:auto; width:12px; height:12px; border:2px solid #fff699; border-radius:50%; box-shadow:0 0 0 1px #3a261d; }
.patch canvas { display:block; width:100%; }
.spot-check figcaption { font-size:15px; }
.spot-check strong { display:block; font-size:18px; color:var(--lecture-accent); margin-top:5px; }
</style>
