<script setup>
import { computed } from 'vue'
import { apple, normalApple } from '../lesson/assets.js'
import introApple from '../../docs/assets/intro_photos/apple.webp?url'
import capture from '../../docs/assets/generated/capture_conditions.jpg?url'

const props = defineProps({ frame: { type: String, required: true } })
const scenes = {
  A: [apple, 960, 640, 160, 0, 636],
  B: [normalApple, 320, 320, 14, 14, 292],
  C: [introApple, 993, 900, 59, 12, 870],
  D: [capture, 2172, 724, 28, 28, 668],
}
const scene = computed(() => scenes[props.frame[0]])
const bounds = computed(() => {
  const [, , , x, y, side] = scene.value
  const delta = props.frame.endsWith('2') ? side * .02 : 0
  return `${x + delta} ${y} ${side} ${side}`
})
</script>

<template>
  <svg v-if="scene" class="group-photo" :data-group-photo="frame[0]" :viewBox="bounds" aria-hidden="true">
    <rect width="2172" height="900" fill="#eaeded"/>
    <image :href="scene[0]" :width="scene[1]" :height="scene[2]"/>
  </svg>
</template>

<style scoped>
.group-photo { display: block; width: 39px; height: 39px; flex: none; border-radius: 3px; overflow: hidden; }
</style>
