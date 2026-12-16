<script setup>
import { ref } from 'vue'

const expanded = ref(false)
const frames = [
  { x: 44, position: '왼쪽 보도' },
  { x: 83, position: '횡단보도 왼쪽 끝' },
  { x: 122, position: '횡단보도 가운데 부근' },
]
</script>

<template>
  <section class="road-example">
    <ol aria-label="같은 자리에서 본 횡단보도">
      <li v-for="(frame, index) in frames" :key="index">
        <svg v-if="index === 0 || expanded" viewBox="0 0 270 148" role="img"
          :aria-label="frame.position + '에 있는 사람과 횡단보도'">
          <rect width="270" height="148" fill="#dcedf3"/>
          <path d="M0 18H37V6H63V23H96V53H0ZM177 52V14H212V26H237V8H270V53Z" fill="#adc8d1"/>
          <path d="M0 28H96M0 39H96M178 36H270M178 45H270" stroke="#f0f6fa" stroke-width="5" stroke-dasharray="11 7"/>
          <path d="M0 49H270V148H0Z" fill="#d9d7cb"/>
          <path d="M111 49H159L247 148H23Z" fill="#5a6d7c"/>
          <path d="M111 49L23 148M159 49L247 148" stroke="#f8f2e5" stroke-width="4"/>
          <path d="M135 55V82M135 136V148" stroke="#f6da8e" stroke-width="3" stroke-dasharray="9 6"/>
          <g v-for="x in [17, 253]" :key="x" :transform="'translate(' + x + ',0)'">
            <path d="M0 33V71" stroke="#725e4e" stroke-width="4"/>
            <circle cy="34" r="19" fill="#407c70"/>
            <circle cx="-4" cy="24" r="13" fill="#6d9b72"/>
          </g>
          <path d="M57 121L74 98H196L213 121Z" fill="#f6f6ea"/>
          <path d="M88 96L76 123M107 96L100 123M126 96L124 123M144 96L146 123M163 96L170 123M182 96L194 123" stroke="#5a6d7c" stroke-width="8"/>
          <g :transform="'translate(' + frame.x + ' 107)'" :data-road-x="frame.x">
            <ellipse cy="3" rx="16" ry="4" fill="#314757" opacity=".3"/>
            <path d="M-5 -19L-8 0M5 -19L8 0" fill="none" stroke="#162f49" stroke-width="7" stroke-linecap="round"/>
            <path d="M-13 -20L-10 -39Q0 -49 10 -39L13 -20" fill="none" stroke="#ab4a23" stroke-width="6" stroke-linecap="round"/>
            <rect x="-9" y="-43" width="18" height="29" rx="5" fill="#ff8c42" stroke="#a54113" stroke-width="1.5"/>
            <circle cy="-52" r="9" fill="#f1b681"/>
            <path d="M-10 -50Q-13 -65 0 -64Q13 -65 10 -52Q5 -52 1 -55Q-5 -50 -10 -50" fill="#23384c"/>
            <path d="M-7 -42L0 -37L7 -42" stroke="#ffdb9a" stroke-width="3" fill="none"/>
          </g>
        </svg>
        <div v-else class="covered" aria-label="아직 보이지 않는 장면">?</div>
        <strong>프레임 {{ index + 1 }}</strong>
      </li>
    </ol>
    <div class="control-row" @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
      <button type="button" :aria-expanded="expanded" @click="expanded = !expanded">
        {{ expanded ? '한 장만 보기' : '연속 사진 보기' }}
      </button>
      <p aria-live="polite">{{ expanded ? '발의 위치를 보면 왼쪽 보도에서 차도로 이동했어요.' : '다음 두 장에서 보행자는 어느 쪽으로 움직일까요?' }}</p>
    </div>
    <aside>
      <p><strong>테슬라 FSD (Supervised)</strong>는 카메라 영상을 신경망으로 처리하는 운전자 보조 기능입니다. 운전자가 계속 감독해야 합니다.</p>
      <p>위 그림은 프레임 비교를 위한 예시입니다. 실제 테슬라 화면이나 판단 과정이 아닙니다.</p>
    </aside>
  </section>
</template>

<style scoped>
.road-example { display: grid; gap: 12px; }
.road-example ol { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; padding: 0; margin: 0; list-style: none; }
.road-example li { margin: 0; text-align: center; font-size: 15px; }
.road-example svg, .covered { display: block; width: 100%; aspect-ratio: 270/148; border-radius: 6px; margin-bottom: 4px; }
.covered { display: grid; place-items: center; color: #577787; font-size: 36px; background: #f1f5fa; box-shadow: inset 0 0 0 1px #c7d8e4; }
.road-example .control-row { justify-content: center; gap: 15px; font-size: 16px; font-weight: 670; }
.road-example button { background: var(--lecture-accent); color: white; }
.road-example aside { background: #edf6f3; border-left: 3px solid #548f84; padding: 8px 13px; font-size: 15px; }
.road-example aside p + p { color: var(--lecture-muted); margin-top: 4px; font-size: 13px; }
</style>
