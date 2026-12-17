<script setup>
import { useLectureChoice } from '../lesson/useLectureStep.js'
import { computed } from 'vue'
import { splitAppleFrames } from '../lesson/calculations.js'

const mode = useLectureChoice(['frame', 'apple'])
const split = computed(() => splitAppleFrames(mode.value))
const labels = { train: '학습', validation: '검증', test: '테스트' }
</script>

<template>
  <div class="lecture-interaction split-lab">
    <div class="control-row" aria-label="데이터 분할 방식">
      <button type="button" :aria-pressed="mode === 'frame'" @click="mode = 'frame'">사진 낱장으로 나누기</button>
      <button type="button" :aria-pressed="mode === 'apple'" @click="mode = 'apple'">사과별로 묶어 나누기</button>
    </div>
    <div class="split-columns">
      <section v-for="(label, partition) in labels" :key="partition" class="concept-card">
        <h2>{{ label }} · {{ split[partition].length }}장</h2>
        <ul>
          <li v-for="frame in split[partition]" :key="frame" :class="{ 'shared-frame': split.shared.includes(frame[0]) }">
            <GroupPhoto :frame="frame" /><span>사과 <strong>{{ frame }}</strong></span>
          </li>
        </ul>
      </section>
    </div>
    <p class="result-panel" aria-live="polite" :data-shared-groups="split.shared.length">
      두 집합 이상에 나온 사과 <strong>{{ split.shared.length }}개</strong><template v-if="split.shared.length"> · {{ split.shared.join(', ') }}</template>
    </p>
  </div>
</template>

<style scoped>
.split-lab .split-columns li { justify-content: start; gap: 8px; }
.split-lab .split-columns li strong { color: var(--lecture-ink); font-size: 16px; }
</style>
