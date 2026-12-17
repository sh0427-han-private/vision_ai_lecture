<script setup>
import { useLectureChoice } from '../lesson/useLectureStep.js'
import { onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'

const sizes = [160, 320, 640]
// One source rectangle drives both the crop and its location in the overview.
const roi = { x: 0.54, y: 0.27, width: 0.15, heightOfWidth: 0.095 }
const region = (width, height) => [roi.x * width, roi.y * height, roi.width * width, roi.heightOfWidth * width]
const [outlineX, outlineY, outlineWidth, outlineHeight] = region(160, 90)
const selected = useLectureChoice([0, 2])
const rendered = ref([])
const failed = ref(false)
onMounted(async () => {
  try {
    const image = new Image()
    image.src = apple
    await image.decode()
    const cropWidth = Math.min(image.naturalWidth, image.naturalHeight * 16 / 9)
    const cropHeight = cropWidth * 9 / 16
    rendered.value = sizes.map(width => {
      const height = width * 9 / 16
      const full = document.createElement('canvas')
      full.width = width
      full.height = height
      const context = full.getContext('2d')
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, (image.naturalWidth - cropWidth) / 2, (image.naturalHeight - cropHeight) / 2,
        cropWidth, cropHeight, 0, 0, width, height)
      const zoom = document.createElement('canvas')
      zoom.width = 300
      zoom.height = 190
      const zoomContext = zoom.getContext('2d')
      zoomContext.imageSmoothingEnabled = false
      const bounds = region(width, height)
      zoomContext.drawImage(full, ...bounds, 0, 0, zoom.width, zoom.height)
      return { full: full.toDataURL(), zoom: zoom.toDataURL(), width, height, cropWidth: bounds[2] }
    })
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <div class="lecture-interaction resolution-lab" @keydown.esc.capture.prevent.stop="$event.target.blur()" @keydown.stop @touchstart.stop @touchend.stop>
    <div class="control-row">
      <button v-for="(width, i) in sizes" :key="width" type="button" :aria-pressed="selected === i" @click="selected = i">{{ width }}×{{ width * 9 / 16 }}</button>
    </div>
    <div v-if="rendered.length" class="resolution-images" :data-raster-width="rendered[selected].width">
      <figure>
        <svg class="resolution-overview" viewBox="0 0 160 90" role="img" aria-label="상자 안이 오른쪽에서 확대하는 위치입니다">
          <image :href="rendered[selected].full" width="160" height="90"/>
          <rect :x="outlineX" :y="outlineY" :width="outlineWidth" :height="outlineHeight" class="roi-edge"/>
          <rect :x="outlineX" :y="outlineY" :width="outlineWidth" :height="outlineHeight" data-resolution-roi class="roi-mark"/>
        </svg>
        <figcaption>{{ rendered[selected].width }}×{{ rendered[selected].height }}에서 상자 안을 확대</figcaption>
      </figure>
      <figure>
        <img :src="rendered[selected].zoom" alt="상자 안 같은 반점 위치를 화면에 크게 확대">
        <figcaption :data-resolution-roi-width="rendered[selected].cropWidth">
          상자 안 가로 {{ rendered[selected].cropWidth }}픽셀 · 화면 표시 크기는 같음
        </figcaption>
      </figure>
    </div>
    <p v-else role="status">{{ failed ? '비교할 사진을 불러오지 못했습니다.' : '해상도를 계산하는 중입니다.' }}</p>
  </div>
</template>

<style scoped>
.resolution-overview { display: block; width: 100%; height: 218px; background: #e8eeee; border-radius: 9px }
.resolution-overview rect { fill: none; vector-effect: non-scaling-stroke }
.roi-edge { stroke: #29251a; stroke-width: 4px }
.roi-mark { stroke: #ffdf83; stroke-width: 2px }
</style>
