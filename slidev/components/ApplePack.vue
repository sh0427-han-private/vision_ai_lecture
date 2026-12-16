<script setup>
defineProps({ x: Number, y: Number })
const color = value => value ? '초록' : '빨강'
</script>

<template>
  <svg class="apple-pack" viewBox="0 0 92 42" role="img" :aria-label="`왼쪽 ${color(x)} 사과, 오른쪽 ${color(y)} 사과`">
    <rect x="1" y="6" width="90" height="35" rx="5" fill="#f5eee0" stroke="#b29977" stroke-width="1.3" />
    <path d="M46 7v33" stroke="#cab393" stroke-width="1.5" />
    <g v-for="(value, i) in [x, y]" :key="i" :transform="`translate(${24 + i * 44} 23)`">
      <path d="M0 -8Q-1 -17 -5 -20" stroke="#654735" stroke-width="2.8" stroke-linecap="round" fill="none" />
      <path d="M0 -11Q1 -22 12 -21Q10 -12 0 -11" fill="#4e783b" />
      <path d="M0 -11C-17 -20 -20 5 -8 13Q-5 15 0 13Q5 15 8 13C20 5 17 -20 0 -11"
        :fill="value ? '#41864b' : '#c24438'" :stroke="value ? '#256038' : '#982b2a'" />
      <path d="M-11 -1Q-11 -7 -7 -8" stroke="#fff" opacity=".6" stroke-width="2.5" stroke-linecap="round" fill="none" />
      <text x="0" y="7" text-anchor="middle" fill="white">{{ value }}</text>
    </g>
  </svg>
</template>

<style scoped>
.apple-pack text { font-size: 16px; font-weight: 750; }
</style>
