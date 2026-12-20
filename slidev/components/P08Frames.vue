<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
import { onBeforeUnmount, ref, watch } from 'vue'
import { clipDuration, inspectionMoment, heldFrameAt, coarseCrop, comparisonTicks, eventWindow, fineCrop, layers, oneSecond } from '../lesson/fps-sampling.js'

const step = useLectureStep(2)
const timeLabel = time => Number(time.toFixed(1)) + ' ms'
const sizeLabel = grid => grid.length + '×' + grid.length
const grayscale = value => 'rgb(' + Math.round(value) + ' ' + Math.round(value) + ' ' + Math.round(value) + ')'

const elapsed = ref(inspectionMoment)
const running = ref(false)
const slowFactor = 3
let started = false
let animation = 0

function stop() {
  cancelAnimationFrame(animation)
  running.value = false
}

function toggle() {
  if (running.value) {
    stop()
    return
  }
  if (!started || elapsed.value >= clipDuration) elapsed.value = 0
  started = true
  const origin = performance.now() - elapsed.value * slowFactor
  running.value = true
  function animate(now) {
    elapsed.value = Math.min(clipDuration, Math.max(0, (now - origin) / slowFactor))
    if (elapsed.value < clipDuration) animation = requestAnimationFrame(animate)
    else stop()
  }
  animation = requestAnimationFrame(animate)
}

function showDrop() {
  stop()
  elapsed.value = inspectionMoment
  started = false
}

watch(step, showDrop)
onBeforeUnmount(stop)
</script>

<template>
  <div class="fps-lesson" :data-equipment-fps="step">
    <template v-if="step === 0">
      <div class="meaning">
        <figure class="single">
          <figcaption><b>프레임 한 장</b><span>0 ms</span></figcaption>
          <EquipmentFrame :frame="oneSecond[0]" />
          <p>이 한 장만으로는 움직였는지 알기 어렵습니다.</p>
        </figure>
        <section class="sequence">
          <h2>같은 설비를 1초 동안 찍으면?</h2>
          <ol aria-label="250 ms 간격으로 얻은 네 프레임">
            <li v-for="frame in oneSecond" :key="frame.tick" :data-teaching-frame="frame.ms">
              <EquipmentFrame :frame="frame" />
              <span>{{ timeLabel(frame.ms) }}</span>
            </li>
          </ol>
          <p>RGB 사진(H×W×3)을 시간순으로 T장 쌓으면 T×H×W×3입니다.</p>
        </section>
      </div>
      <aside class="summary">
        <strong>FPS = 카메라가 1초에 기록하는 프레임 수</strong>
        <p>이 예는 0.25초마다 한 장, 즉 <b>4 FPS</b>입니다. 영상의 재생 속도와는 다른 이야기입니다.</p>
      </aside>
      <p class="disclosure">강의용으로 그린 설비와 검사 대상입니다. 실제 공정 영상이 아닙니다.</p>
    </template>

    <template v-else-if="step === 1">
      <section class="fps-compare" aria-label="같은 2.4초 구간을 초당 15장과 60장으로 기록한 결과">
        <h2>같은 2.4초를 15 FPS와 60 FPS로 찍으면</h2>
        <div class="compare-player">
          <button type="button" class="play-pair" :aria-pressed="running" @click="toggle">
            {{ running ? '두 영상 일시정지' : '두 영상 함께 재생' }}
          </button>
          <button type="button" class="jump-event" @click="showDrop">액적 순간 보기</button>
          <span>같은 원본 · 같은 시계 · ⅓ 배속으로 약 7초 재생</span>
          <span class="capture-clock">공통 시각 <b :data-capture-clock="elapsed">{{ timeLabel(elapsed) }}</b></span>
        </div>
        <div class="clip-pair">
          <figure v-for="row in layers" :key="row.fps" :data-clip-rate="row.fps" :data-held-tick="heldFrameAt(row,elapsed).tick">
            <EquipmentFrame :frame="heldFrameAt(row,elapsed)" />
            <figcaption><b>{{ row.fps }} FPS · {{ row.count }}장</b>　표시 프레임 {{ timeLabel(heldFrameAt(row,elapsed).ms) }}</figcaption>
          </figure>
        </div>
        <div class="capture-axis">
          <span>액적 구간 확대</span>
          <span v-for="frame in comparisonTicks" :key="frame.tick" :class="{ event: frame.drop }">{{ timeLabel(frame.ms) }}</span>
        </div>
        <div v-for="row in layers" :key="row.fps" class="capture-row" :data-capture-rate="row.fps" :data-total-captured="row.count">
          <div class="capture-label"><b>{{ row.fps }} FPS</b></div>
          <div v-for="(sample, index) in row.timeline" :key="index" class="capture-slot"
            :class="{ skipped: !sample, event: comparisonTicks[index].drop }" :data-source-tick="comparisonTicks[index].tick"
            :data-captured="Boolean(sample)" :data-sampled-drop="Boolean(sample?.drop)">
            {{ sample ? (sample.drop ? '액적' : '●') : '미촬영' }}
          </div>
        </div>
      </section>
      <aside class="summary">
        <strong>15 FPS는 액적 직전과 직후를, 60 FPS는 그 사이에 액적이 보이는 두 장을 찍었습니다.</strong>
        <p>액적은 {{ eventWindow.start }}–{{ eventWindow.end }} ms에 나타났습니다. 15 FPS가 1,200 ms의 그림을 보여 주는 동안, 60 FPS는 액적이 보이는 프레임으로 바뀝니다.</p>
      </aside>
      <p class="disclosure">모의 60 FPS 원본을 두 간격으로 골랐습니다. ⅓ 배속은 비교용입니다. 더 높은 FPS도 촬영 시점과 노출에 따라 짧은 변화를 놓칠 수 있습니다.</p>
    </template>

    <template v-else>
      <div class="sampling-choices">
        <section data-spatial-sampling>
          <h2>작아서 안 보이나요? <span>공간 해상도</span></h2>
          <p>같은 순간, 같은 표면을 서로 다른 픽셀 수로 봅니다.</p>
          <div class="surface-pair">
            <figure v-for="grid in [coarseCrop, fineCrop]" :key="grid.length">
              <svg :viewBox="'0 0 '+grid.length+' '+grid.length" shape-rendering="crispEdges"
                role="img" :aria-label="sizeLabel(grid)+' 픽셀로 나타낸 같은 표면의 얇은 흠집'">
                <g v-for="(row,y) in grid" :key="y">
                  <rect v-for="(value,x) in row" :key="x" :x="x" :y="y" width="1" height="1" :fill="grayscale(value)" />
                </g>
              </svg>
              <figcaption>{{ sizeLabel(grid) }}</figcaption>
            </figure>
          </div>
          <p class="panel-result">같은 자리의 얇은 흠집이 <b>픽셀 수가 많은 쪽</b>에 더 또렷합니다.</p>
        </section>
        <section data-temporal-sampling>
          <h2>짧아서 안 찍혔나요? <span>촬영 FPS</span></h2>
          <p>같은 크기의 영상을 서로 다른 간격으로 찍습니다.</p>
          <div class="stamps" role="img" aria-label="액적 순간에 15 FPS는 찍지 않았고 60 FPS는 두 장을 기록합니다.">
            <div><span>시각(ms)</span><span v-for="frame in comparisonTicks" :key="frame.tick" :class="{ event: frame.drop }">{{ Number(frame.ms.toFixed(0)) }}</span></div>
            <div v-for="row in layers" :key="row.fps">
              <b>{{ row.fps }} FPS</b>
              <span v-for="(sample,index) in row.timeline" :key="index" :class="{ event: comparisonTicks[index].drop }">{{ sample ? '●' : '–' }}</span>
            </div>
          </div>
          <p class="panel-result"><b>촬영 간격을 줄이면</b> 짧게 나타나는 변화를 기록할 기회가 늘어납니다.</p>
        </section>
      </div>
      <aside class="summary">
        <strong>해상도는 한 장 안의 세부, FPS는 시간 사이의 빈틈입니다.</strong>
        <p>둘 다 높이는 게 답은 아닙니다. 필요한 결함 크기·지속 시간에 맞추고, 조명·초점·노출을 실제 촬영 조건에서 확인합니다.</p>
      </aside>
    </template>
  </div>
</template>

<style scoped>
.fps-lesson { display:grid; gap:10px; }
.fps-lesson figure { margin:0; }
.fps-lesson svg { display:block; width:100%; border-radius:3px; }
.meaning { display:grid; grid-template-columns: .85fr 2fr; gap:14px; align-items:stretch; }
.single, .sequence { min-width:0; padding:9px 12px; background:#edf3f6; border-top:3px solid #7da4b6; }
.single figcaption { display:flex; align-items:baseline; justify-content:space-between; gap:4px; margin-bottom:6px; }
.single figcaption b { color:var(--lecture-ink); font-size:20px; }
.single figcaption span, .sequence li span { color:var(--lecture-muted); font-size:13px; font-variant-numeric:tabular-nums; }
.single p, .sequence p { margin-top:6px; color:var(--lecture-ink); font-size:14px; }
.sequence { border-color:#6c9e93; background:#edf5f1; }
.sequence ol { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:7px; padding:0; margin:9px 0; list-style:none; }
.sequence li { min-width:0; margin:0; text-align:center; }
.sequence li span { display:block; padding-top:3px; }
.summary { background:#eaf5f2; border-left:3px solid #679e91; padding:7px 11px; color:var(--lecture-ink); }
.summary strong { font-size:16px; color:var(--lecture-accent); }
.summary p { margin-top:2px; font-size:14px; }
.disclosure { color:var(--lecture-muted); font-size:12px; }
.fps-compare { display:grid; gap:4px; }
.capture-axis, .capture-row { display:grid; grid-template-columns:85px repeat(9,minmax(0,1fr)); gap:5px; align-items:stretch; }
.compare-player { display:flex; align-items:center; flex-wrap:wrap; gap:7px; min-width:0; color:var(--lecture-muted); font-size:13px; }
.play-pair, .jump-event { padding:2px 9px; min-height:30px; border:1px solid #6e9f9a; border-radius:4px; background:#e9f4f0; color:#1c5a51; font-size:13px; font-weight:730; cursor:pointer; }
.jump-event { background:#f8f1e5; border-color:#ba9d72; color:#765224; }
.play-pair[aria-pressed=true] { background:#276859; color:white; }
.capture-clock { margin-left:auto; min-width:100px; font-variant-numeric:tabular-nums; }
.clip-pair { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.clip-pair figure { min-width:0; padding:4px; text-align:center; background:#e9f2f2; border-top:2px solid #80a8ae; }
.clip-pair figure:last-child { background:#f2f2e8; border-color:#c0aa76; }
.clip-pair figure svg { margin:0 auto; height:82px; width:auto; max-width:100%; }
.clip-pair figcaption { color:var(--lecture-muted); font-size:13px; line-height:1.3; }
.capture-axis span { background:#eff3f6; padding:1px 3px; border-radius:2px; text-align:center; color:var(--lecture-muted); font-size:13px; line-height:1.25; }
.capture-axis .event { background:#f3dfb6; color:#784922; font-weight:730; }
.capture-label { align-self:center; line-height:1.15; padding-left:2px; }
.capture-label b { color:var(--lecture-ink); font-size:13px; }
.capture-slot { text-align:center; padding:1px; color:#28546a; border:1px solid #d4e1e5; border-radius:3px; background:#edf3f6; font-size:12px; line-height:1.2; }
.capture-slot.skipped { border-style:dashed; color:#536674; }
.capture-slot.event { border-color:#cda04f; background:#f9ebce; color:#76441e; font-weight:720; }
.sampling-choices { display:grid; grid-template-columns:1fr 1fr; gap:13px; }
.sampling-choices section { min-width:0; padding:8px 12px; display:flex; flex-flow:column; gap:6px; background:#edf4f6; border-top:3px solid #83aab9; }
.sampling-choices section + section { background:#eef6f1; border-color:#81a99b; }
.sampling-choices h2 span { margin-left:5px; color:var(--lecture-accent); font-size:14px; }
.sampling-choices p { color:var(--lecture-ink); font-size:14px; }
.surface-pair { display:flex; justify-content:space-evenly; gap:8px; }
.surface-pair figure { text-align:center; font-size:13px; }
.surface-pair svg { width:106px; aspect-ratio:1; border:1px solid #71828a; }
.stamps { display:grid; align-content:center; gap:3px; flex:1; }
.stamps div { display:grid; grid-template-columns:56px repeat(9,minmax(0,1fr)); text-align:center; gap:4px; }
.stamps span, .stamps b { color:var(--lecture-muted); padding:1px; white-space:nowrap; font-size:13px; }
.stamps span.event { background:#f2dfb9; color:#795229; }
.panel-result { margin-top:auto; border-top:1px solid #c7dce2; padding-top:5px; }
</style>
