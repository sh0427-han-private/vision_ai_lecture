<script setup>
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
const { $clicks }=useSlideContext()
const { isPrintMode,isPrintWithClicks }=useNav()
// The normal print view keeps the max-pooling worksheet.
const scene=computed(()=>isPrintMode.value&&!isPrintWithClicks.value?-1:Math.min(12,Math.max(-1,(Number($clicks.value)||0)-1)))
</script>
<template><slot :scene="scene" /></template>
