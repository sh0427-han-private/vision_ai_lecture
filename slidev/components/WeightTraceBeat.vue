<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const step = useLectureStep(8)
</script>
<template><slot :step="step" /></template>
