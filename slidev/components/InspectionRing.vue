<script setup>
defineProps({ fill: { type: String, required: true }, chipped: Boolean })
</script>

<template>
  <svg viewBox="0 0 64 44" role="img" :aria-label="chipped ? '오른쪽 위가 깨진 고리' : '가장자리가 온전한 고리'">
    <path
      :d="chipped ? 'M32 2A20 20 0 1 0 52 22L43 20L41 13L36 12L38 3Z' : 'M32 2a20 20 0 1 0 0 40a20 20 0 1 0 0 -40Z'"
      :fill="fill" stroke="#496676" stroke-width="1.8"/>
    <circle cx="32" cy="22" r="9" fill="#f5f9fe" stroke="#496676" stroke-width="1.6"/>
  </svg>
</template>
