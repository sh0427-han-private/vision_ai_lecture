<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { ballFrames, frameTime } from '../lesson/ball-frames.js'

const road = ref(false)
const frameIndex = ref(0)
const playing = ref(false)
let timer

function stopPlayback() {
  clearInterval(timer)
  playing.value = false
}

function switchScene() {
  stopPlayback()
  road.value = !road.value
  frameIndex.value = 0
}

function play() {
  if (playing.value) return
  frameIndex.value = 0
  playing.value = true
  timer = setInterval(() => {
    frameIndex.value++
    if (frameIndex.value === ballFrames.length - 1) stopPlayback()
  }, 500)
}

function advanceFrame() {
  stopPlayback()
  frameIndex.value = (frameIndex.value + 1) % ballFrames.length
}

onBeforeUnmount(stopPlayback)
</script>

<template>
  <section class="video-frames-lesson lecture-interaction">
    <div class="control-row sequence-label" @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
      <strong>{{ road ? '한 장으로 이동 방향을 알 수 있을까요?' : '같은 카메라' }}</strong>
      <span v-if="!road">0.25초마다 한 장</span>
      <button type="button" @click="switchScene">{{ road ? '공 장면 보기' : '도로 장면 보기' }}</button>
    </div>
    <RoadFrames v-if="road" />
    <template v-else>
      <ol class="ball-filmstrip" aria-label="시간순으로 늘어놓은 프레임 네 장">
        <li v-for="frame in ballFrames" :key="frame.number" :data-ball-frame="frame.number" :data-frame-ms="frame.ms">
          <figure>
            <VideoFrameScene :frame="frame" />
            <figcaption><strong>프레임 {{ frame.number }}</strong><span>{{ frameTime(frame) }}</span></figcaption>
          </figure>
        </li>
      </ol>
      <div class="frame-player">
        <div class="player-text">
          <h2>한 화면에서 빠르게 이어 보면 움직여 보입니다</h2>
          <p>위의 그림 네 장을 그대로 사용합니다.</p>
          <div class="control-row player-controls"
            @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
            <button type="button" class="play-frames" :aria-disabled="playing" @click="play">
              {{ playing ? '재생 중' : '느리게 재생' }}
            </button>
            <button type="button" class="next-frame" @click="advanceFrame">다음 프레임</button>
          </div>
        </div>
        <figure class="player-preview" :data-preview-frame="frameIndex + 1">
          <VideoFrameScene :frame="ballFrames[frameIndex]" />
          <figcaption :aria-live="playing ? 'off' : 'polite'">프레임 {{ frameIndex + 1 }} / {{ ballFrames.length }}</figcaption>
        </figure>
      </div>
    </template>
  </section>
</template>

<style scoped>
.video-frames-lesson { display: grid; gap: 12px; }
.sequence-label { display: flex; align-items: center; gap: 11px; color: var(--lecture-muted); font-size: 15px; }
.sequence-label button { margin-left: auto; }
.sequence-label strong { color: var(--lecture-accent); font-size: 18px; }
.ball-filmstrip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 23px; list-style: none; margin: 0; padding: 0; }
.ball-filmstrip li { position: relative; min-width: 0; margin: 0; }
.ball-filmstrip li:not(:last-child)::after {
  position: absolute; top: 40%; right: -20px; content: '→' / ''; color: var(--lecture-accent); font-size: 17px; font-weight: 700;
}
.ball-filmstrip figcaption { display: flex; justify-content: space-between; gap: 8px; font-size: 15px; }
.ball-filmstrip figcaption strong { color: var(--lecture-ink); font-size: 16px; }
.ball-filmstrip figcaption span { font-variant-numeric: tabular-nums; }
.frame-player { display: grid; grid-template-columns: minmax(0, 1fr) 151px; align-items: center; gap: 20px; padding: 8px 13px; background: #edf6f3; border-left: 3px solid #548f84; }
.player-text { display: grid; justify-items: start; gap: 5px; }
.player-text p { color: var(--lecture-muted); font-size: 15px; }
.player-controls button { min-height: 31px; }
.player-controls button[aria-disabled='true'] { opacity: .65; }
.player-controls .next-frame { display: none; }
.player-preview figcaption { margin-top: 3px; text-align: center; font-size: 13px; }
@media (prefers-reduced-motion: reduce) {
  .player-controls .play-frames { display: none; }
  .player-controls .next-frame { display: inline-block; }
}
</style>
