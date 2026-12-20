<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const props = defineProps({ at: { type: Number, required: true } })
const step = useLectureStep(props.at)
</script>

<template>
  <slot :step="step" />
</template>
