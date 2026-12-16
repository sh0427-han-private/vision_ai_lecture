<script setup>
import { computed, useId } from 'vue'
import { shoeExamples, shoePatch } from '../lesson/representation-examples.js'

const props = defineProps({ shoe: { type: String, required: true }, masked: Boolean, patch: Boolean, outlinePatch: Boolean, decorative: Boolean })
const specimen = computed(() => shoeExamples.find(item => item.id === props.shoe))
const patchViewBox = Object.values(shoePatch).join(' ')
const id = useId()
const alt = computed(() => props.patch ? specimen.value.name + '에서 가렸던 부분의 원래 그림'
  : specimen.value.name + (props.masked ? ', 가운데 네모 영역을 가림' : props.outlinePatch ? ', 원래 그림에 가렸던 위치를 표시' : ''))
</script>

<template>
  <svg class="learn-shoe" :viewBox="patch ? patchViewBox : '0 0 160 100'" :role="decorative ? undefined : 'img'"
    :aria-label="decorative ? undefined : alt" :aria-hidden="decorative ? 'true' : undefined"
    :data-shoe="shoe" :data-patch="patch ? patchViewBox : undefined">
    <defs>
      <pattern :id="id+'-cover'" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#41566d"/>
        <path d="M-1 1l2-2M0 6l6-6m-1 7 2-2" stroke="#8799ad" stroke-width=".8"/>
      </pattern>
    </defs>
    <rect width="160" height="100" fill="#edf3f7"/>
    <path d="M12 84h136" stroke="#d4e1e7" stroke-width="2" stroke-linecap="round"/>
    <g stroke="#294257" stroke-width="1.8" stroke-linejoin="round">
      <template v-if="specimen.silhouette === 'sneaker'">
        <path d="M18 72q0-5 5-8l13-6 17-7 10-11q4-5 9-3l14 8q7 4 15-1l11-8q5-4 10 1l14 13 4 20-6 7H18Z" :fill="specimen.fill"/>
        <path d="M22 65l19-4 28 4 29-12 18-10 17 10q3 7 4 14H99L83 76H22Z" :fill="specimen.trim" stroke="none"/>
        <path d="M57 52l14-7 23 9-7 9-23 4z" :fill="specimen.fill"/>
        <path d="M64 51l15 6m-21-1 14 6m2-15 13 5" stroke="#f7fafc" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M18 71q32 6 57 3l24-5h40v8q-1 5-6 5H26q-9 0-8-11Z" fill="#f8f4e9"/>
        <path d="M34 78h36m31-2h25" stroke="#a6b3bb" stroke-width="1.2" stroke-linecap="round"/>
      </template>
      <template v-else-if="specimen.silhouette === 'boot'">
        <path d="M20 73q-3-8 8-13l29-12 16-12 3-17q0-3 6-3h43q6 0 5 6l-2 33 8 14-1 8H21Z" :fill="specimen.fill"/>
        <path d="M83 22h39l-1 13H81Z" :fill="specimen.trim"/>
        <path d="M74 41l9-5 11 5-23 19-8-5z" :fill="specimen.trim"/>
        <path d="m72 44 13 4m-19 2 13 4m-20 1 13 4" stroke="#edf4fa" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M20 71l39 2 29-5 46 2 2 8v4h-12v-3h-8v3h-12v-3h-8v3H84v-3h-8v3H22Z" fill="#a3b1be"/>
      </template>
      <template v-else>
        <path d="M18 73q-1-8 13-13l36-9q14-3 23-15l18 4q8 1 15-5l7-1q8 9 10 30l-4 12H20Z" :fill="specimen.fill"/>
        <path d="M83 49q22-14 52 4l4 11q-28-10-60-2l-28 4-14-3Z" :fill="specimen.trim"/>
        <path d="M77 47q6-6 12-10l17 5-10 12-23 5z" :fill="specimen.fill"/>
        <path d="M18 73q31 4 64 0l21-5h36v10h-22v-4h-12l-23 5H23q-6 0-5-6Z" fill="#695343"/>
      </template>
    </g>
    <rect v-if="masked" v-bind="shoePatch" :fill="'url(#'+id+'-cover)'" stroke="#223c59" stroke-width="1.2"/>
    <rect v-if="outlinePatch" v-bind="shoePatch" fill="none" stroke="#d49e34" stroke-width="1.6" stroke-dasharray="3 2"/>
  </svg>
</template>

<style scoped>
.learn-shoe { display:block; width:100%; height:auto; }
</style>
