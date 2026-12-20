<script setup>
import { rows } from '../lesson/dense-example.js'

const maxScore = Math.max(...rows.map(row => row.score))
</script>

<template>
  <section class="inspection-overview">
    <figure>
      <h2>모델에 넣는 사진</h2>
      <AppleView crop="240 85 475 475" />
      <figcaption>사진 한 장 · 64×64×3</figcaption>
    </figure>
    <span aria-hidden="true">→</span>
    <figure>
      <h2>특징 추출 · 작은 무늬 찾기</h2>
      <div class="patches">
        <div><AppleView crop="534 169 110 110" /><span>반점 주변</span></div>
        <div><AppleView crop="377 214 110 110" /><span>다른 위치</span></div>
      </div>
      <figcaption>여러 곳에서 색과 경계를 비교</figcaption>
    </figure>
    <span aria-hidden="true">→</span>
    <figure>
      <h2>분류 · 점수 비교</h2>
      <div class="class-scores">
        <div v-for="row in rows" :key="row.label" :class="{ chosen: row.score === maxScore }">
          <strong data-class-score>{{ row.label }} {{ row.score }}</strong>
          <i :style="{ width: (100 * row.score / maxScore) + '%' }" />
        </div>
      </div>
      <figcaption>더 높은 점수를 받은 <b>{{ rows.find(row => row.score === maxScore).label }}</b> 선택</figcaption>
    </figure>
  </section>
  <p class="example-note"><b>예측은 정상 · 사람의 정답은 불량</b>　반점을 놓쳤습니다. 가운데 두 그림은 사진 일부를 확대한 예입니다.</p>
</template>

<style scoped>
.inspection-overview { display:grid; grid-template-columns:repeat(2,minmax(0,1fr) 26px) minmax(0,1fr); align-items:center; text-align:center; gap:9px }
.inspection-overview figure { display:grid; gap:12px; min-width:0 }
.inspection-overview h2 { font-size:19px }
.inspection-overview figure > :nth-child(2) { width:100%; height:166px; border-radius:5px; background:var(--lecture-surface) }
.patches { display:grid; grid-template-columns:1fr 1fr; align-items:center; gap:8px; padding:10px; font-size:14px }
.patches svg { display:block; width:100%; margin-bottom:7px }
.class-scores { display:grid; padding:18px 22px; gap:12px; text-align:left; font-size:18px }
.class-scores i { display:block; height:17px; background:#8da6bf; margin-top:5px }
.chosen i { background:var(--lecture-accent) }
.inspection-overview > span { font-size:28px; color:var(--lecture-accent) }
.inspection-overview figcaption { font-size:16px }
.inspection-overview b { color:var(--lecture-accent) }
.example-note { text-align:center; font-size:14px; color:var(--lecture-muted) }
</style>
