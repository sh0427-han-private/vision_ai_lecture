<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const step = useLectureStep(1)
const questions = [
  ['input', '이 영역의 사진은 어떤 숫자로 바뀌나요?', '흑백은 한 칸에 밝기 하나, 컬러는 한 칸에 RGB 세 값을 담습니다.'],
  ['features', 'CNN은 작은 특징을 어떻게 찾나요?', '같은 커널을 옮기며 계산해 특징 맵의 한 칸씩 채웁니다.'],
  ['training', '학습할 때 무엇이 바뀌나요?', '학습은 오차를 줄이도록 가중치를 바꿉니다. 새 웨이퍼를 검사할 때는 고정합니다.'],
  ['evaluation', '알림이 없는 검사 영역도 봐야 할까요?', '네. 알림이 없던 곳도 사람이 검사해야 놓친 불량을 셀 수 있습니다.'],
]
</script>

<template>
  <div class="recap-questions illustrated-recap">
    <section v-for="[topic, question, answer] in questions" :key="topic" :data-recap-figure="topic">
      <LessonMiniGraphic :topic="topic"/>
      <div>
        <h2>{{ question }}</h2>
        <p v-if="step">{{ answer }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.illustrated-recap { grid-template-columns: 1fr 1fr; gap: 11px; }
.illustrated-recap section { display: grid; grid-template-columns: 151px 1fr; gap: 10px; align-items: start; min-height: 139px; padding: 12px; background: var(--lecture-surface); border-top: 2px solid #91b0c3; }
.illustrated-recap h2 { font-size: 16px; padding: 2px 0; }
.illustrated-recap p { margin-top: 6px; padding: 0 !important; font-size: 14px; }
</style>
