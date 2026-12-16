<script setup>
const questions = [
  ['input', '사진은 컴퓨터에 어떻게 들어가나요?', '픽셀마다 밝기나 RGB 값이 숫자 배열에 들어갑니다.'],
  ['features', 'CNN은 작은 특징을 어떻게 찾나요?', '같은 커널을 옮기며 계산해 특징 맵의 한 칸씩 채웁니다.'],
  ['training', '학습할 때 무엇이 바뀌나요?', '학습에서는 오차에 따라 가중치를 바꾸고, 추론에서는 고정합니다.'],
  ['evaluation', '알림이 없는 사과도 확인해야 할까요?', '네. 기준을 고정하고 처음 보는 사과에 정답을 붙입니다. 조명별로 놓친 불량과 잘못 울린 알림을 셉니다.'],
]
</script>

<template>
  <div class="recap-questions lecture-interaction illustrated-recap" @keydown.stop @keydown.esc.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
    <section v-for="[topic, question, answer] in questions" :key="topic" :data-recap-figure="topic">
      <LessonMiniGraphic :topic="topic"/>
      <details>
        <summary>{{ question }}</summary><p>{{ answer }}</p>
      </details>
    </section>
  </div>
</template>

<style scoped>
.illustrated-recap { grid-template-columns: 1fr 1fr; gap: 11px; }
.illustrated-recap section { display: grid; grid-template-columns: 151px 1fr; gap: 10px; align-items: start; min-height: 139px; padding: 12px; background: var(--lecture-surface); border-top: 2px solid #91b0c3; }
.illustrated-recap details { border: 0; padding: 0 4px; }
.illustrated-recap details > summary { font-size: 16px; padding: 2px 0; }
.illustrated-recap details > p { margin-top: 6px; padding: 0 !important; font-size: 14px; }
</style>
