<script setup>
import { useNav } from '@slidev/client'
import { useLectureStep } from '../lesson/useLectureStep.js'
import { computed, ref, watch } from 'vue'
import { nextWeight, regression, training } from '../lesson/calculations.js'

const step = useLectureStep(1)
const { next, prev } = useNav()
const weight = ref(training.initialWeight)
const steps = ref(0)
const result = computed(() => regression(weight.value))
const format = value => String(Number(value.toFixed(3)))

function train() {
  if (steps.value === 8) return
  weight.value = nextWeight(weight.value)
  steps.value += 1
}

function reset() {
  weight.value = training.initialWeight
  steps.value = 0
}

watch(step, beat => {
  reset()
  if (beat) train()
}, { immediate: true })
</script>

<template>
  <div class="lecture-interaction training-lab" @keydown.stop @keydown.esc.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
    <div class="training-context"><AppleView zoom/><span>사과 판정과는 다른 작은 예제입니다. 예측이 틀리면 값을 어떻게 바꾸는지만 살펴봅니다.</span></div>
    <div class="training-layout">
      <section class="training-calculation">
        <h2>정답 4를 맞히도록 학습시키면?</h2>
        <div class="training-input"><span>고정 입력 {{ training.input }}</span><span aria-hidden="true">·</span><span>비교할 정답 {{ training.target }}</span></div>
        <div class="training-equation" aria-live="polite">예측 = {{ format(weight) }} × {{ training.input }} = <strong data-learning="prediction">{{ format(result.predicted) }}</strong></div>
        <div class="control-row">
          <button class="training-step" type="button" :disabled="steps >= 8" @click="step ? train() : next()">학습 1단계</button>
          <button type="button" @click="step ? prev() : reset()">초기화</button>
          <span>{{ steps }}회 갱신</span>
        </div>
        <p>가중치 W = <b data-learning="weight">{{ format(weight) }}</b></p>
        <p>손실 = ({{ format(result.predicted) }} − {{ training.target }})² = <b data-learning="loss">{{ format(result.loss) }}</b></p>
      </section>
      <section class="training-chart">
        <h2>예측이 정답에 가까워지는 과정</h2>
        <div class="training-bars" aria-hidden="true">
          <div><strong>{{ training.target }}</strong><i style="height: var(--chart-y)"/></div>
          <div><strong>{{ format(result.predicted) }}</strong><i :style="{ height: `calc(var(--chart-y) * ${result.predicted / training.target})` }"/></div>
        </div>
        <div class="training-chart-labels"><span>정답(고정)</span><span>현재 예측</span></div>
      </section>
    </div>
  </div>
</template>
