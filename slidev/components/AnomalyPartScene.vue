<script setup>
import { useId } from 'vue'
import { pixelGray } from '../lesson/anomaly-demo.js'

defineProps({
  scene: { type: String, required: true },
  gray: { type: Number, required: true },
  revealed: { type: Boolean, default: true },
})

const metal = useId()
const sceneLabel = {
  reference: '정상 기준 부품',
  normal: '표면이 고른 정상 부품',
  dent: '가운데가 움푹 찍힌 부품',
  reflection: '표면은 고르지만 가운데 빛이 반사된 정상 부품',
}
</script>

<template>
  <svg class="anomaly-part" viewBox="0 9 210 101" role="img" :aria-label="`${revealed ? sceneLabel[scene] : '비교 부품'} 개념도. 점선 안의 회색 밝기는 ${gray}.`">
    <defs>
      <linearGradient :id="metal" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#d0dee4"/>
        <stop offset="48%" stop-color="#9baeb9"/>
        <stop offset="100%" stop-color="#c7d6df"/>
      </linearGradient>
    </defs>
    <rect x="10" y="16" width="190" height="86" rx="13" :fill="`url(#${metal})`" stroke="#637b89" stroke-width="2"/>
    <rect x="17" y="22" width="176" height="73" rx="9" fill="none" stroke="#edf7f8" stroke-width="2"/>
    <path d="M46 36H164M46 80H164" fill="none" stroke="#75909f" stroke-width="1"/>
    <g fill="#587789" stroke="#eaf7fa" stroke-width="1.5">
      <circle cx="31" cy="38" r="6"/><circle cx="179" cy="38" r="6"/>
      <circle cx="31" cy="79" r="6"/><circle cx="179" cy="79" r="6"/>
    </g>
    <g v-if="scene === 'dent'" stroke-width="2" fill="none">
      <path d="M75 49C83 36 123 30 139 47C149 61 130 77 107 78C85 80 61 66 75 49Z" fill="#76838e" stroke="#51616b"/>
      <path d="M76 60C83 74 118 81 136 57" stroke="#c5d5db"/>
      <path d="M79 52C94 39 118 37 132 48" stroke="#364f5c"/>
    </g>
    <path v-if="scene === 'reflection'" d="M75 85L110 34H132L100 85ZM111 85L147 34H155L124 85Z" fill="#f9fdff" opacity=".82"/>
    <rect x="93" y="46" width="24" height="24" :fill="pixelGray(gray)" :data-gray="gray"/>
    <rect x="90" y="43" width="30" height="30" fill="none" stroke="#f8f8ff" stroke-width="2.5"/>
    <rect x="90" y="43" width="30" height="30" fill="none" stroke="#204a60" stroke-dasharray="4 2" stroke-width="2"/>
  </svg>
</template>

<style scoped>
.anomaly-part { width: 100%; height: auto; display: block; }
</style>
