<script setup>
import { onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
const channels = ref([])
const sourcePhoto = ref('')
const location = { x:118, y:45 }
const rgb = ref([])
const error = ref('')


onMounted(async () => {
  try {
    const image = new Image()
    image.src = apple
    await image.decode()
    const canvas = document.createElement('canvas')
    canvas.width = 192
    canvas.height = 128
    const context = canvas.getContext('2d', { willReadFrequently: true })
    context.drawImage(image, 0, 0, canvas.width, canvas.height)
    const buffer = context.getImageData(0, 0, canvas.width, canvas.height).data
    const source = canvas.toDataURL('image/png')
    const i = (location.y * canvas.width + location.x) * 4
    rgb.value = Array.from(buffer.slice(i, i+3))
    channels.value = ['R', 'G', 'B'].map((name, channel) => {
      const layer = context.createImageData(canvas.width, canvas.height)
      for (let i = 0; i < buffer.length; i += 4) {
        layer.data[i + channel] = buffer[i + channel]
        layer.data[i + 3] = 255
      }
      context.putImageData(layer, 0, 0)
      return { name, src: canvas.toDataURL('image/png') }
    })
    sourcePhoto.value = source
  } catch {
    error.value = '사진을 숫자로 읽을 수 없습니다.'
  }
})
</script>

<template>
  <div v-if="sourcePhoto" class="rgb-map-example" data-input-shape="128×192×3">
    <div class="channel-picture" :style="{ '--pick-x': (location.x + .5)/192*100+'%', '--pick-y': (location.y+.5)/128*100+'%' }">
      <figure><div class="marked"><img :src="sourcePhoto" alt="192×128로 줄인 사과 사진"><i /></div><figcaption>RGB 사진 · 128×192×3</figcaption></figure>
      <figure v-for="(channel,i) in channels" :key="channel.name">
        <div class="marked"><img :src="channel.src" :alt="`${channel.name} 채널의 위치별 값`"><i /></div>
        <figcaption>{{ channel.name }} 채널 · 이 점은 <b>{{ rgb[i] }}</b></figcaption>
      </figure>
    </div>
    <p class="featured-stat" :data-source-rgb="rgb.join(',')" :data-source-x="location.x" :data-source-y="location.y">사진을 줄이면서 좌표와 RGB 값은 조금 바뀌었습니다. 오른쪽 세 장은 줄인 사진의 같은 칸을 보여줍니다.</p>
  </div>
  <p v-else role="status">{{ error || '색 채널 계산 중' }}</p>
</template>

<style scoped>
.rgb-map-example { display:grid; gap:15px }
.rgb-map-example .marked { position:relative }
.marked i { position:absolute; left:var(--pick-x); top:var(--pick-y); width:13px; height:13px; transform:translate(-50%,-50%); border:2px solid #fce04f; outline:2px solid #182b48; border-radius:50%; pointer-events:none }
.channel-picture figcaption { font-size:15px }
</style>
