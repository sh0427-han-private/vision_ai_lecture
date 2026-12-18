<script setup>
import { useLectureChoice } from '../lesson/useLectureStep.js'
import { computed } from 'vue'
const options = [
  { id: 'architecture', label: 'CNN 구조' },
  { id: 'classify', label: '분류' },
  { id: 'question', label: '사진에 질문' },
  { id: 'edit', label: '사진 편집' },
]
const active = useLectureChoice(options.map(option => option.id))
const request = computed(() => active.value === 'question' ? '컵 옆에 뭐가 있어?' : '컵을 파랗게 바꿔줘')
</script>

<template>
  <div class="vision-task-modes lecture-interaction"
    @keydown.esc.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <nav class="control-row mode-tabs" aria-label="P36에서 볼 예시">
      <button v-for="p in options" :key="p.id" type="button" :data-task-mode="p.id" :aria-pressed="active===p.id"
        @click="active=p.id">{{ p.label }}</button>
    </nav>
    <section v-if="active==='architecture'" class="original" data-desk-state="architecture">
      <NetworkDiagram mode="backbone" />
    </section>
    <section v-else class="desk-task" :data-desk-state="active">
      <figure class="desk-input">
        <h2>같은 컵과 숟가락 그림</h2>
        <DeskScene />
        <figcaption v-if="active==='classify'">입력 · 사진</figcaption>
        <figcaption v-else>입력 · 사진 + “{{ request }}”</figcaption>
      </figure>
      <span class="task-arrow" aria-hidden="true">→</span>
      <figure class="desk-output" aria-live="polite">
        <template v-if="active==='edit'">
          <h2>출력 예 · 바뀐 이미지</h2>
          <DeskScene blue />
          <figcaption>같은 구도에서 컵 색만 바꾼 교육용 도식</figcaption>
        </template>
        <template v-else>
          <h2>{{ active==='classify' ? '출력 예 · 정해진 범주의 이름' : '출력 예 · 질문에 대한 문장' }}</h2>
          <output class="desk-answer" :class="active">
            <strong>{{ active==='classify' ? '컵' : '컵 옆에 숟가락이 있어요.' }}</strong>
            <small>{{ active==='classify' ? '범주 예: 컵 / 그릇 / 병' : '입력 질문에 맞춘 텍스트' }}</small>
          </output>
          <figcaption>{{ active==='classify' ? '이 예는 대표 물체 하나의 이름을 고릅니다.' : '답은 글입니다. 이미지의 픽셀은 바꾸지 않습니다.' }}</figcaption>
        </template>
      </figure>
      <p class="demo-note">설명용 예시입니다. 실제 추론·편집 결과가 아닙니다.</p>
    </section>
  </div>
</template>

<style scoped>
.vision-task-modes { display:grid; gap:10px; }
.mode-tabs { display:flex; flex-wrap:nowrap; gap:8px; }
.vision-task-modes .mode-tabs button { min-height:32px; padding:4px 13px; }
.vision-task-modes:has(.original) { gap: 5px; }
.original :deep(.network-diagram) { gap: 4px; }
.original :deep(.lecture-architecture svg) { max-height:249px; }
.desk-task { display:grid; grid-template-columns:minmax(0, 1fr) 27px minmax(0, 1fr); align-items:center; gap:9px 15px; }
.desk-task figure { min-width:0; background:#f4f8f9; border:1px solid #cbdcdf; padding:9px 12px !important; border-radius:6px; }
.desk-task h2 { font-size:16px !important; margin-bottom:6px !important; }
.desk-task :deep(.desk-scene) { width:100%; max-height:192px; }
.desk-task figcaption { font-size:14px !important; }
.task-arrow { color:#246875; font-size:27px; }
.desk-answer { display:grid; align-content:center; gap:8px; padding:14px; height:192px; border-radius:8px; background:#e2edf0; color:#18394d; }
.desk-answer strong { font-size:25px; }
.desk-answer small { color:#31556a; font-size:14px; }
.desk-answer.classify strong { justify-self:start; padding:6px 18px; background:#fff; border-radius:5px; }
.demo-note { grid-column:1/-1; color:var(--lecture-muted); font-size:14px; }
</style>
