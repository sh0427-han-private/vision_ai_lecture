<script setup>
import { onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
const channels = ref([])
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
    channels.value = ['R', 'G', 'B'].map((name, channel) => {
      const layer = context.createImageData(canvas.width, canvas.height)
      for (let i = 0; i < buffer.length; i += 4) {
        layer.data[i + channel] = buffer[i + channel]
        layer.data[i + 3] = 255
      }
      context.putImageData(layer, 0, 0)
      return { name, src: canvas.toDataURL('image/png') }
    })
  } catch {
    error.value = '사진을 숫자로 읽을 수 없습니다.'
  }
})
</script>

<template>
  <div v-if="channels.length" class="channel-picture">
    <figure><AppleView/><figcaption>RGB 사진</figcaption></figure>
    <figure v-for="channel in channels" :key="channel.name">
      <img :src="channel.src" :alt="`${channel.name} 채널의 위치별 값`">
      <figcaption>{{ channel.name }} 채널 · H×W</figcaption>
    </figure>
  </div>
  <p v-else role="status">{{ error || '색 채널 계산 중' }}</p>
</template>
