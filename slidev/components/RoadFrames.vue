<script setup>
import { computed, ref, watch } from 'vue'
import { analyzeFrame, frameSpecs, height, renderFrame, width } from '../lesson/dashcam.js'

const props = defineProps({ glare: Boolean })
function shot(spec, glare = false) {
  const pixels = renderFrame(spec, glare)
  return { ...spec, pixels, output: analyzeFrame(pixels) }
}
const frames = frameSpecs.map(spec => shot(spec))
const washed = shot(frameSpecs.at(-1), true)
const selectedFrame = ref(frames.length - 1)
const current = computed(() => props.glare ? washed : frames[selectedFrame.value])
watch(() => props.glare, () => { selectedFrame.value = frames.length - 1 })
const timestamp = frame => (frame.ms / 1000).toFixed(2) + '초'
const label = frame => frame.output.lamps ? frame.output.lamps.width + 'px' : '없음'

function paint(el, { value: [frame, processed] }) {
  const ctx = el.getContext('2d')
  if (!ctx) return
  const { pixels, output } = frame
  if (processed) {
    const rgba = pixels.slice()
    for (let i = 0; i < output.lane.length; i++) {
      if (!output.lane[i]) continue
        rgba[i * 4] = Math.round(rgba[i * 4] * 0.23 + 30)
        rgba[i * 4 + 1] = 233
        rgba[i * 4 + 2] = Math.round(rgba[i * 4 + 2] * 0.20 + 142)
    }
    ctx.putImageData(new ImageData(rgba, width, height), 0, 0)
    const box = output.lamps
    if (box) {
      ctx.strokeStyle = '#253042'
      ctx.lineWidth = 3.2
      ctx.strokeRect(box.x - 3, box.y - 3, box.width + 6, box.height + 6)
      ctx.strokeStyle = '#ffde76'
      ctx.lineWidth = 1.5
      ctx.strokeRect(box.x - 3, box.y - 3, box.width + 6, box.height + 6)
    }
  } else {
    ctx.putImageData(new ImageData(pixels, width, height), 0, 0)
  }
}
const vPaint = { mounted: paint, updated: paint }
</script>

<template>
  <section class="road-example" :data-dashcam="glare ? 'glare' : 'sequence'" :data-frame-ms="current.ms">
    <div class="road-pair">
      <figure>
        <figcaption><b>입력</b> 전방 카메라 RGB 프레임 <small>{{ timestamp(current) }}</small></figcaption>
        <canvas :width="width" :height="height" v-paint="[current, false]" role="img"
          :aria-label="glare ? '역광으로 도로와 앞차가 하얗게 번진 프레임' : '차선과 앞차가 보이는 도로 프레임'"/>
      </figure>
      <figure>
        <figcaption><b>출력</b> 같은 프레임에서 골라낸 픽셀 <small>{{ timestamp(current) }}</small></figcaption>
        <canvas :width="width" :height="height" v-paint="[current, true]" role="img"
          :aria-label="glare ? '역광 부분이 차선 후보로 잘못 표시되었고 후미등 후보는 없음' : '차선 후보가 초록색, 후미등 후보 범위가 노란 상자로 표시됨'"/>
        <p class="road-key">
          <span class="lane-key">밝은 무채색 → 차선 후보 <strong :data-lane-count="current.output.laneCount">{{ current.output.laneCount.toLocaleString('ko-KR') }}칸</strong></span>
          <span class="car-key">붉은 픽셀 → 후미등 후보 <strong :data-lamp-span="current.output.lamps?.width ?? 0">{{ current.output.lamps ? '폭 ' + label(current) : label(current) }}</strong></span>
        </p>
      </figure>
    </div>
    <div v-if="!glare" class="road-comparison">
      <ol aria-label="시각을 바꾸어 프레임 비교">
        <li v-for="(frame, index) in frames" :key="frame.ms">
          <button type="button" :data-frame-pick="frame.ms" :aria-pressed="index === selectedFrame" @click="selectedFrame = index">
            <canvas :width="width" :height="height" v-paint="[frame, true]" aria-hidden="true"/>
            <span>{{ timestamp(frame) }} <b>{{ label(frame) }}</b></span>
          </button>
        </li>
      </ol>
      <p><b>시간을 따라 보면:</b> 앞차의 후미등 후보 폭이 커집니다. 다가오는 것처럼 보여도 픽셀만으로 실제 거리나 속도는 알 수 없습니다.</p>
    </div>
    <div v-else class="road-warning">
      <strong>같은 시각·같은 앞차. 역광만 추가했는데 무엇이 달라졌나요?</strong>
      <p>차선 후보가 {{ frames.at(-1).output.laneCount.toLocaleString('ko-KR') }}칸에서 {{ current.output.laneCount.toLocaleString('ko-KR') }}칸으로 늘었습니다. 밝게 번진 부분을 차선 후보로 잘못 골랐고, 후미등 후보는 나오지 않았습니다.</p>
    </div>
    <aside>
      합성 프레임과 픽셀 규칙으로 만든 예입니다. 실제 테슬라 영상·화면·알고리즘은 아닙니다.
      테슬라 FSD (Supervised)는 카메라 입력을 처리하며 운전자 감독이 필요한 보조 기능입니다.
    </aside>
  </section>
</template>

<style scoped>
.road-example { display:grid; gap:8px; }
.road-pair { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.road-pair figure { min-width:0; padding:7px 10px; background:#eef4f6; border-top:3px solid #86a9b8; }
.road-pair figure + figure { background:#eaf3ef; border-color:#548f84; }
.road-pair figcaption { display:flex; gap:7px; align-items:baseline; margin:0 0 5px; font-size:14px; }
.road-pair figcaption b { font-size:15px; color:var(--lecture-accent); }
.road-pair figcaption small { margin-left:auto; color:var(--lecture-muted); font-variant-numeric:tabular-nums; }
.road-pair canvas { display:block; margin:0 auto; width:auto; max-width:100%; height:151px; border-radius:3px; background:#465761; }
.road-key { display:flex; gap:13px; justify-content:center; flex-wrap:wrap; padding:4px 0 0; font-size:13px; line-height:1.25; }
.road-key span::before { content:''; display:inline-block; margin-right:4px; width:7px; height:7px; background:#16856d; }
.road-key .car-key::before { background:#a66b17; }
.road-comparison { display:grid; grid-template-columns:1.3fr 1fr; gap:13px; align-items:center; }
.road-comparison ol { display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:5px; margin:0; padding:0; list-style:none; }
.road-comparison li { margin:0; min-width:0; }
.road-comparison button { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:5px; width:100%; min-height:36px; padding:3px 4px; line-height:1.15; font-size:12px; background:#f5f8fa; border:1px solid #c8d8e1; border-radius:4px; }
.road-comparison button canvas { width:39px; height:22px; border-radius:2px; }
.road-comparison button[aria-pressed='true'] { background:#e3f2ed; border-color:#588f84; color:#165249; }
.road-comparison button b { white-space:nowrap; font-variant-numeric:tabular-nums; }
.road-warning { background:#f9f1e4; border-left:3px solid #af8758; padding:6px 11px; }
.road-warning strong { color:#7a4423; font-size:14px; }
.road-warning p, .road-comparison p { color:var(--lecture-ink); font-size:13px; line-height:1.3; }
.road-example aside { border-top:1px solid #d9e3e8; padding-top:5px; font-size:12px; line-height:1.35; color:var(--lecture-muted); }
</style>
