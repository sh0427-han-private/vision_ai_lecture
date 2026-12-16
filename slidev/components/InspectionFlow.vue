<script setup>
const stages = [
  ['input', '사진과 정답', '사과마다 정상·불량 표시'],
  ['features', '특징 계산', '픽셀에서 무늬를 뽑음'],
  ['training', '가중치 학습', '정답과 비교해 갱신'],
  ['evaluation', '새 사진 평가', '놓친 불량과 잘못 울린 알림 확인'],
]
</script>

<template>
  <figure class="inspection-recap-flow" data-inspection-flow>
    <ol>
      <li v-for="[topic, title, detail] in stages" :key="topic">
        <h2>{{ title }}</h2>
        <LessonMiniGraphic :topic="topic"/>
        <p>{{ detail }}</p>
      </li>
    </ol>
    <figcaption>같은 검사 과정을 설명하는 서로 다른 교육용 예제입니다.</figcaption>
  </figure>
</template>

<style scoped>
.inspection-recap-flow ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0; padding: 0; list-style: none; gap: 27px; }
.inspection-recap-flow li { position: relative; display: grid; grid-template-rows: auto auto 1fr; align-items: start; gap: 8px; margin: 0; padding: 9px; background: var(--lecture-surface); border-top: 2px solid #88aabd; }
.inspection-recap-flow li:not(:last-child)::after { content: ''; position: absolute; top: 48%; right: -24px; width: 21px; height: 10px; background: #507895; clip-path: polygon(0 40%, 68% 40%, 68% 5%, 100% 50%, 68% 95%, 68% 60%, 0 60%); }
.inspection-recap-flow li p { font-size: 14px; color: var(--lecture-muted); }
</style>
