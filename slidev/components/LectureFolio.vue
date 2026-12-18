<script setup>
defineProps({ number: { type: String, required: true } })
</script>

<template>
  <span class="lecture-signature">
    <span class="lecture-credit">메모리 설비/부품기술팀 한상훈(sh0427.han)</span>
    <span class="lecture-page">{{ number }}</span>
  </span>
</template>
