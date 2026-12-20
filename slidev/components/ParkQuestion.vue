<script setup>
import photo from '../figures/park-1280.png?url'
import { PARK_CROP as area } from '../lesson/park-renderer.js'
defineProps({ reveal: Boolean })
const framing = [area.x, area.y, area.n, area.n].join(' ')
</script>

<template>
  <section class="park-question">
    <figure>
      <svg viewBox="0 0 1280 853" role="img" aria-label="가을 공원의 길에 파란 옷을 입고 달리는 사람과 자전거를 타는 사람이 있습니다.">
        <image :href="photo" width="1280" height="853" />
        <g v-if="reveal" :transform="'translate(' + area.x + ' ' + area.y + ')'" data-focus-region>
          <rect :width="area.n" :height="area.n" stroke="#142a47" stroke-width="12" fill="none" />
          <rect :width="area.n" :height="area.n" stroke="#ffdb57" stroke-width="7" fill="none" />
        </g>
      </svg>
      <figcaption><a href="https://commons.wikimedia.org/wiki/File:Central_Park_in_Autumn.jpg" target="_blank" rel="noopener noreferrer">Central Park in Autumn · Paul Harrison</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · 초점 표시 예시</figcaption>
    </figure>
    <div class="questions">
      <div><b>앨범에서 검색</b><h2>사람이 있는 사진인가요?</h2><p>예, 두 사람이 보입니다.</p></div>
      <div>
        <b>카메라로 촬영</b>
        <h2>달리는 친구는 어디에 있나요?</h2>
        <div v-if="reveal" class="answer">
          <svg :viewBox="framing" role="img" aria-label="노란 틀 안의 달리는 사람 확대">
            <image :href="photo" width="1280" height="853" />
          </svg>
          <p>파란 옷을 입은 사람에게<br>초점을 맞춥니다.</p>
        </div>
        <p v-else>화면에서 초점을 맞출 곳을 짚어 보세요.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.park-question { display: grid; grid-template-columns: 515px 1fr; gap: 26px; align-items: center; }
.park-question svg { display: block; width: 100%; }
.park-question figcaption { font-size: 11px; letter-spacing: 0; }
.park-question a { text-decoration: underline; letter-spacing: 0; }
.questions { display: grid; gap: 26px; }
.questions > div { border-top: 2px solid var(--lecture-line); padding-top: 12px; }
.questions b { color: var(--lecture-accent); font-size: 16px; }
.questions h2 { font-size: 22px; line-height: 1.4; margin: 5px 0 !important; }
.questions p { color: var(--lecture-muted); font-size: 17px; }
.answer { display: flex; align-items: center; gap: 13px; margin-top: 10px; }
.answer svg { width: 100px; outline: 3px solid #ffdb57; outline-offset: -3px; }
</style>
