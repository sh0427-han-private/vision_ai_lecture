<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const step = useLectureStep(1)
const REPRESENTATIVE = 3
const base = import.meta.env.BASE_URL
const host = ref(null)
const problem = ref(false)
const complete = ref(false)
const prepared = ref(false)
let player
let disposed = false

async function mount() {
  if (!host.value || player || disposed) return
  const mounting = host.value
  try {
    const { mountCnn } = await import(/* @vite-ignore */ base + 'cnn-visual/v6.mjs')
    if (host.value !== mounting || disposed || player) return
    player = mountCnn(host.value, { controls: false, returnPointerFocus: true, fontUrl: base + 'redesign-fonts/PretendardVariable.woff2' })
    await player.moveTo(REPRESENTATIVE, { animate: false })
    if (!disposed && host.value === mounting) prepared.value = true
  } catch {
    if (!disposed) problem.value = true
  }
}

async function toggle() {
  if (!player || disposed || !prepared.value) return
  prepared.value = false
  complete.value = !complete.value
  player.controls(complete.value)
  await player.moveTo(complete.value ? 0 : REPRESENTATIVE, { animate: false })
  prepared.value = true
}

function detach() {
  player?.destroy()
  player = undefined
  complete.value = false
  prepared.value = false
  problem.value = false
}

onMounted(mount)
onBeforeUnmount(() => {
  disposed = true
  detach()
})

function setHost(el) {
  host.value = el
  if (el) mount()
  else detach()
}
</script>

<template>
    <WindowLab v-if="!step" mode="pool" />
    <section v-else data-cnn-p34 aria-label="CNN 특징 맵 비교" class="alex-p34">
      <div class="control-row alex-p34-controls">
        <span>학습하지 않은 교육용 CNN · 특징 맵 4장, 16장</span>
        <a :href="base + 'cnn-visual/v6-provenance.json'" target="_blank" rel="noopener">출처</a>
        <button type="button" @click="toggle" :disabled="!prepared" :aria-pressed="complete">{{ complete ? '대표 모습으로' : 'CNN 전체 보기' }}</button>
      </div>
      <p v-if="problem" role="status">CNN 그림을 불러오지 못했습니다. 다음 장의 실제 SqueezeNet 예는 계속 볼 수 있습니다.</p>
      <div v-else :ref="setHost" class="alex-p34-canvas" :data-cnn-mode="complete ? 'whole' : 'representative'"/>
    </section>
</template>

<style scoped>
.alex-p34 { width:100%; min-width:0; }
.alex-p34-controls { justify-content:flex-start; margin-bottom:3px; color:var(--lecture-muted); font-size:13px; gap:9px; }
.alex-p34-controls button { margin-left:auto; min-height:30px; }
.alex-p34-controls a { color:var(--lecture-blue); text-underline-offset:2px; }
.alex-p34-canvas { width:100%; block-size:315px; }
</style>
