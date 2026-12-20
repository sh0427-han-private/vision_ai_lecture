<script setup>
import { useLectureChoice } from '../lesson/useLectureStep.js'
import { computed } from 'vue'
import { appleBoxes } from '../lesson/calculations.js'
import { everyday } from '../lesson/everyday.js'

const props = defineProps({ challenge: Boolean })

const options = [
  { name: '분류', term: 'Classification', ask: '상태를?', question: '사진 전체', output: '정상 0.2 · 불량 0.8 → 불량', mode: 'photo' },
  { name: '검출', term: 'Detection', ask: '위치를?', question: '반점 위치', output: `반점 0.9 · 상자 (${appleBoxes.target.x}, ${appleBoxes.target.y}, ${appleBoxes.target.width}, ${appleBoxes.target.height})`, mode: 'box' },
  { name: '분할', term: 'Segmentation', ask: '어느 칸까지?', question: '픽셀별 영역', output: '픽셀별 점수 ≥ 0.5 → 반점 마스크', mode: 'mask' },
]
const active = useLectureChoice(props.challenge ? [null, 1, 2] : [0, 1, 2])
const selected = computed(() => options[active.value])
const feedback = [
  '분류 라벨은 불량이 있다는 사실을 알려 주지만, 불량 픽셀을 가리키지 않습니다.',
  '검출 박스는 결함 위치를 둘러싸므로 박스 안의 정상 영역도 함께 포함합니다.',
  '결함 칸만 세는 데 마스크를 씁니다. 박스 안에 함께 들어간 정상 칸은 세지 않습니다.',
]
</script>

<template>
  <div v-if="challenge" class="lecture-interaction task-challenge" @keydown.esc.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <figure>
      <AppleView :mode="selected?.mode ?? 'photo'" crop="425 130 330 210" />
      <figcaption>같은 사과의 반점을, 고른 답의 형태로 표시합니다.</figcaption>
    </figure>
    <div>
      <div class="control-row" aria-label="정답 형식 선택">
        <button v-for="(option, i) in options" :key="option.name" type="button" :aria-pressed="active === i" @click="active = i">{{ option.name }}</button>
      </div>
      <div class="area-panel" aria-live="polite"><LabelArea :mode="selected?.mode" /></div>
      <div class="result-panel" aria-live="polite">
        <p v-if="selected" :data-task-answer="active === 2 ? 'correct' : 'incorrect'">{{ feedback[active] }}</p>
        <p v-else>반점에 속하는 픽셀만 세려면 어느 형태가 필요할까요?</p>
      </div>
    </div>
  </div>
  <div v-else class="lecture-interaction task-layout" @keydown.esc.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <div class="task-panels" aria-label="Vision AI 과제 선택">
      <button v-for="(option, i) in options" :key="option.name" class="task-panel" type="button" :aria-label="option.name" :aria-pressed="active === i" @click="active = i">
        <strong data-task-question>{{ option.name }} · {{ option.term }}</strong>
        <AppleView :mode="option.mode" crop="425 130 330 210"/>
        <span class="task-question">{{ option.ask }} · {{ option.question }}</span>
        <span class="task-answer">{{ option.output }}</span>
        <span class="task-question">{{ ['사진 한 장에 점수가 가장 높은 이름 하나', '원본 기준 왼쪽·위·너비·높이 (px)', '기준 이상인 픽셀만 색칠'][i] }}</span>
      </button>
    </div>
    <div class="result-panel everyday-result" aria-live="polite">
      <EverydayScene :scene="everyday[active].scene" />
      <div>
        <span>{{ everyday[active].where }}</span>
        <p>{{ everyday[active].question }}</p>
        <strong>{{ everyday[active].answer }}</strong>
      </div>
    </div>
  </div>
</template>

<style scoped>
.area-panel { margin-top:10px }
.task-panel [data-task-question] { font-size:17px; color:var(--lecture-ink) }
.task-panel .task-answer { font-size:15px; }
.task-panel .task-question { font-size:14px; }
.everyday-result { display:grid; grid-template-columns:135px 1fr; align-items:center; gap:14px; padding-block:7px }
.everyday-result span { font-size:13px; font-weight:650 }
.everyday-result p { color:var(--lecture-ink); font-size:18px; font-weight:700 }
.everyday-result strong { font-size:14px; color:var(--lecture-accent) }
</style>
