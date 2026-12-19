<script setup>
import { computed, watch } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const { $page, $renderContext } = useSlideContext()
const { currentSlideNo, isPrintMode, queryClicks } = useNav()
const active = computed(() => !isPrintMode.value && ['slide', 'presenter'].includes($renderContext.value) && currentSlideNo.value === $page.value)
// The retired cup reveals used clicks=1..3. Preserve the slide link without
// requiring invisible Back presses, and never change the next slide's query.
watch([active, queryClicks], ([shown, n]) => {
  if (shown && n > 0) queryClicks.value = 0
}, { immediate: true })
</script>

<template>
  <section class="backbone-conclusion" data-desk-state="architecture">
    <NetworkDiagram mode="backbone" />
  </section>
</template>

<style scoped>
.backbone-conclusion :deep(.network-diagram) { gap: 4px; }
.backbone-conclusion :deep(.lecture-architecture svg) { max-height: 249px; }
</style>
