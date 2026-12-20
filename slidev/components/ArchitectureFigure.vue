<script setup>
import { computed, useId } from 'vue'
import source from '../../docs/assets/lesson/cnn_apple_architecture.svg?raw'
import { rows } from '../lesson/dense-example.js'
import { apple } from '../lesson/assets.js'

const props = defineProps({ compact: Boolean, showClassifierLabel: Boolean, highlight: { type: Array, default: () => [] } })
const identifier = useId()
const figure = computed(() => {
  // Use the checked-in drawing, including its local photo and accessible labels.
  let svg = source.replace('../vision_task_apple_reference.jpg', apple)
    .replace(/arch-(title|desc|arrow)\b/g, `$&-${identifier}`)
    // Slidev preloads adjacent slides. Keep each embedded SVG's marker rule local.
    .replace('<svg ', `<svg id="architecture-${identifier}" `)
    .replace('.arch-path{', `#architecture-${identifier} .arch-path{`)
  if (props.compact) svg = svg.replace('height="430" viewBox="0 0 1280 430"', 'height="85" viewBox="0 0 1280 85"')
  // On the P36 full diagram only: label the existing green Dense bracket at its centre.
  if (props.showClassifierLabel && !props.compact) svg = svg
    .replace('S1 · P1', '무늬 찾기')
    .replace('S1 · P1', '특징 조합')
    .replace('공간 축소', '최댓값 선택')
    .replace('정상 Score', '정상 ' + rows[0].score)
    .replace('불량 Score', '불량 ' + rows[1].score)
    .replace('점수 미측정', '가상 점수')
    .replace('</svg>',
    '<text data-arch-role="classifier" x="1039" y="356" text-anchor="middle" style="font-size:23px">Classifier · 분류기</text></svg>')
  for (const stage of props.highlight) {
    svg = svg.replace(`class="arch-node" data-arch-node="${stage}"`, `class="arch-node arch-hi" data-arch-node="${stage}"`)
  }
  return svg
})
</script>

<template>
  <div class="lecture-architecture" :class="{ 'architecture-strip': compact }" v-html="figure" />
</template>
