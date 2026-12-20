<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
const reveal = useLectureStep(1)
</script>

<template>
  <figure v-if="!reveal" class="album-vote">
    <EverydayScene scene="album" hide-answer />
    <figcaption><b>A</b><b>B</b><b>C</b></figcaption>
  </figure>
  <section v-else class="ai-opening">
    <figure class="album-example">
      <div class="album-query"><span>사진 검색</span><strong>강아지</strong></div>
      <EverydayScene scene="album" />
      <figcaption><b>✓ 정답 · 강아지</b><span>귀 규칙의 선택 · 고양이</span></figcaption>
    </figure>
    <div class="methods">
      <article class="method-card">
        <span class="method-sign" aria-hidden="true">↳</span>
        <div>
          <h2>사람이 규칙을 써 줍니다</h2>
          <p>“귀가 뾰족하면 강아지.” 이 규칙은 강아지를 놓치고 고양이를 고릅니다.</p>
        </div>
      </article>
      <article class="method-card">
        <span class="method-sign" aria-hidden="true">◫</span>
        <div>
          <h2>예시에서 기준을 배웁니다 · 머신러닝</h2>
          <p>머신러닝은 데이터에서 규칙을 배웁니다. 전통적인 머신러닝의 한 예로 귀 길이와 얼굴 폭을 입력합니다.</p>
        </div>
      </article>
      <article class="method-card">
        <span class="method-sign" aria-hidden="true">▤</span>
        <div>
          <h2>볼 특징까지 배웁니다 · 딥러닝</h2>
          <p>딥러닝은 머신러닝의 한 갈래입니다. 여러 층의 신경망이 사진에서 구별에 쓸 특징까지 배웁니다.</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.album-vote { width: 580px; align-self: center; }
.album-vote svg { display: block; width: 100%; }
.album-vote figcaption { display: grid; grid-template-columns: repeat(3, 1fr); padding: 0 12px; text-align: center; font-size: 21px; color: var(--lecture-ink); }
.ai-opening { display:grid; grid-template-columns: .97fr 1.03fr; gap: 25px; align-items:center; }
.ai-opening .album-example { min-width:0; padding:15px; border:1px solid var(--lecture-line); border-radius:10px; background:var(--lecture-surface); }
.album-query { display:flex; align-items:center; gap:12px; margin-bottom:9px; }
.album-query span { color:var(--lecture-muted); font-size:15px; font-weight:700; }
.album-query strong { padding:4px 17px; border-radius:6px; border:1px solid var(--lecture-line); background:#fff; color:var(--lecture-ink); font-size:19px; }
.album-example :deep(svg) { display:block; width:100%; height:auto; }
.album-example figcaption { display:flex; justify-content:space-between; margin-top:8px; font-size:15px; color:#904215; }
.album-example figcaption b { color:#126352; }
.methods { display:grid; gap:9px; }
.method-card { display:grid; grid-template-columns:33px 1fr; gap:10px; align-items:start; padding:11px 12px; border:1px solid var(--lecture-line); border-radius:8px; background:var(--lecture-surface); }
.method-sign { display:grid; place-items:center; width:32px; height:32px; border-radius:6px; background:#e6eff6; color:var(--lecture-blue); font-size:23px; font-weight:750; }
.method-card h2 { font-size:19px; }
.method-card p { margin:3px 0 0 !important; color:var(--lecture-muted); font-size:15px; }
</style>
