<script setup>
import { computed, ref } from 'vue'
import { trackingSample } from '../lesson/video-ocr.js'

const mode = ref('frames')
const sample = computed(() => trackingSample(mode.value))
const stages = [
  ['frames', '프레임만 보기'],
  ['stable', '같은 ID로 연결'],
  ['switch', '가려진 뒤 ID가 바뀌면?'],
]
</script>

<template>
  <section class="cart-tracking lecture-interaction" :data-tracking-mode="mode">
    <div class="tracking-controls control-row" role="group" aria-label="추적 예시 모드"
      @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
      <button v-for="[value, label] in stages" :key="value" type="button" :data-track-mode="value"
        :aria-pressed="mode === value" @click="mode = value">{{ label }}</button>
      <span>설명용 그림 · 실시간 모델 아님</span>
    </div>

    <div class="tracked-frames" aria-label="시간순 프레임 3장">
      <figure v-for="({ carts, note }, i) in sample.frames" :key="i" :data-track-frame="i + 1">
        <div class="frame-top"><strong>프레임 {{ i + 1 }}</strong><span>시점 {{ i + 1 }}</span></div>
        <svg viewBox="0 0 252 151" role="img"
          :aria-label="`프레임 ${i + 1}. ${note} ${carts.map(c => c.trackId === null ? c.letter : c.letter + '에 ID ' + c.trackId).join(', ')}`">
          <rect width="252" height="151" rx="6" fill="#e9eef3"/>
          <path d="M0 58H252V151H0Z" fill="#e0e7e8"/>
          <path d="M0 56h252M0 143h252" stroke="#9aafb8" stroke-width="2"/>
          <path d="M0 105h252" stroke="#fff" stroke-dasharray="12 9" stroke-width="2"/>
          <path d="M15 62h19m-5-4 5 4-5 4M236 137h-19m5-4-5 4 5 4" fill="none" stroke="#748697" stroke-width="2"/>
          <g v-for="{ letter, x, y, trackId } in carts" :key="letter"
            :transform="`translate(${x} ${y})`" :data-cart="letter" :data-track-id="trackId">
            <ellipse cx="26" cy="36" rx="28" ry="8" fill="#8299a0" opacity=".24"/>
            <path d="M4 8L12 0H48L54 8V31H4Z" :fill="letter === 'A' ? '#397976' : '#925b2a'" stroke="#294356" stroke-width="1.5"/>
            <path d="M12 0H48L54 8H4Z" :fill="letter === 'A' ? '#72a9a0' : '#c4905b'"/>
            <path d="M4 24h50v6H4Z" fill="#d7dee1" opacity=".8"/>
            <circle cx="14" cy="33" r="5" fill="#233951"/><circle cx="46" cy="33" r="5" fill="#233951"/>
            <text class="cart-letter" x="29" y="22">{{ letter }}</text>
            <template v-if="trackId !== null">
              <rect class="track-box" x="-2" y="-3" width="62" height="44" rx="3" />
              <rect class="track-tag" x="-2" y="-26" width="47" height="20" rx="3" :class="{ switched: trackId === 3 }"/>
              <text class="id-label" x="22" y="-11">ID {{ trackId }}</text>
            </template>
          </g>
        </svg>
        <figcaption>{{ note }}</figcaption>
      </figure>
    </div>

    <div class="tracking-result" aria-live="polite">
      <template v-if="mode === 'frames'">
        <strong>실제 카트 2대</strong>
        <span>그림 3장을 시간순으로 보면 사라졌다가 다시 나온 카트를 연결할 수 있습니다.</span>
      </template>
      <template v-else>
        <strong :data-track-count="sample.uniqueIds.length">실제 2대 · ID로 센 수 {{ sample.uniqueIds.length }}대</strong>
        <span v-if="mode === 'switch'">같은 A를 ID 3으로 다시 세어, 박스가 맞아도 1대가 늘었습니다.</span>
        <span v-else>가려졌다 나온 A에 ID 1을 다시 달았습니다. ID 1과 2만 셉니다.</span>
      </template>
    </div>
  </section>
</template>

<style scoped>
.cart-tracking { display: grid; gap: 17px; }
.tracking-controls > span { margin-left: auto; color: var(--lecture-muted); font-size: 14px; }
.tracked-frames { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 22px; }
.tracked-frames figure { min-width: 0; position: relative; }
.tracked-frames figure:not(:last-child) .frame-top::after {
  position: absolute; content: '→'; right: -19px; top: 24px; color: var(--lecture-blue); font-size: 17px;
}
.frame-top { display:flex; justify-content: space-between; align-items:center; margin-bottom: 6px; font-size: 16px; }
.frame-top span { color: var(--lecture-muted); font-size: 13px; }
.tracked-frames svg { width: 100%; display: block; }
.tracked-frames figcaption { font-size: 15px; text-align: center; }
.cart-letter, .id-label { fill: #fff; font-weight: 750; text-anchor: middle; }
.cart-letter { font-size: 15px; }
.tracked-frames .id-label { font-size: 14px; letter-spacing: 0; }
.track-box { fill: none; stroke: #0d5360; stroke-width: 2; }
.track-tag { fill: #0d5360; }
.track-tag.switched { fill: #ab421a; }
.tracking-result { display: flex; gap: 15px; align-items: center; padding: 8px 11px; background: #edf6f3; border-left: 3px solid #548f84; }
.tracking-result strong { color: #165c57; white-space: nowrap; }
.tracking-result span { color: var(--lecture-muted); font-size: 15px; }
</style>
