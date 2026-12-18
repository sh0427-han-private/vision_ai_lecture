<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const beat = useLectureStep(1)
</script>
<template><slot :network="beat === 1" /></template>
