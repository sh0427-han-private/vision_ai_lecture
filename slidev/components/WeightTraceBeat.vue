<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const step = useLectureStep(5)
</script>
<template><slot :step="step" /></template>
