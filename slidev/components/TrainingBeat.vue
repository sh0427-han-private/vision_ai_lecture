<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const props = defineProps({ at: { type: Number, required: true }, topic: { type: String, required: true } })
const step = useLectureStep(props.at)
</script>

<template>
  <slot v-if="step < at" />
  <TrainingTermsPanel v-else :topic="topic" />
</template>
