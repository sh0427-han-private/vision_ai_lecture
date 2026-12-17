<script setup>
import { heldOutGroups } from '../lesson/teaching-visual-values.js'

const names = { train: '학습', validation: '검증', test: '테스트' }
</script>

<template>
  <div class="grouped-retest" data-held-out>
    <section v-for="(frames, key) in heldOutGroups" :key="key" :data-phase="key">
      <h2>{{ names[key] }}</h2>
      <div class="frame-row">
        <div v-for="(first, i) in frames.filter((_, j) => j % 2 === 0)" :key="first" class="frame-pair">
          <span><WaferInspectionGraphic :frame="first[0]"/>{{ first }}</span>
          <span><WaferInspectionGraphic :frame="first[0]"/>{{ frames[i * 2 + 1] }}</span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.grouped-retest { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 10px; }
.grouped-retest section { background: var(--lecture-surface); padding: 7px 12px; border-top: 2px solid #93adbf; }
.grouped-retest section[data-phase='test'] { background: #e9f5ef; border-color: #83b6a1; }
.frame-row { display: flex; gap: 9px; margin-top: 5px; }
.frame-pair { display: flex; gap: 4px; border: 1px solid #a2b7c6; border-radius: 3px; padding: 3px; }
.frame-pair span { display: flex; align-items: center; gap: 4px; padding-right: 3px; background: #fff; font-size: 14px; font-weight: 650; }
.frame-pair .wafer-inspection { width: 25px; height: 25px; }
</style>
