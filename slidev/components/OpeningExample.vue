<template>
  <section class="ai-opening">
    <figure class="album-example">
      <div class="album-query"><span>사진 검색</span><strong>강아지</strong></div>
      <EverydayScene scene="album" />
      <figcaption>왼쪽은 귀가 접힌 강아지, 오른쪽은 귀가 뾰족한 고양이입니다.</figcaption>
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
          <p>전통적인 머신러닝의 한 예입니다. 사람이 귀 길이와 얼굴 폭을 재면 모델이 구분 기준을 배웁니다.</p>
        </div>
      </article>
      <article class="method-card">
        <span class="method-sign" aria-hidden="true">▤</span>
        <div>
          <h2>볼 특징까지 배웁니다 · 딥러닝</h2>
          <p>딥러닝은 머신러닝의 한 갈래입니다. 사진을 보며 어떤 모양을 비교할지도 함께 배웁니다.</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.ai-opening { display:grid; grid-template-columns: .97fr 1.03fr; gap: 25px; align-items:center; }
.ai-opening .album-example { min-width:0; padding:15px; border:1px solid var(--lecture-line); border-radius:10px; background:var(--lecture-surface); }
.album-query { display:flex; align-items:center; gap:12px; margin-bottom:9px; }
.album-query span { color:var(--lecture-muted); font-size:15px; font-weight:700; }
.album-query strong { padding:4px 17px; border-radius:6px; border:1px solid var(--lecture-line); background:#fff; color:var(--lecture-ink); font-size:19px; }
.album-example :deep(svg) { display:block; width:100%; height:auto; }
.album-example figcaption { margin-top:8px; font-size:14px; }
.methods { display:grid; gap:9px; }
.method-card { display:grid; grid-template-columns:33px 1fr; gap:10px; align-items:start; padding:11px 12px; border:1px solid var(--lecture-line); border-radius:8px; background:var(--lecture-surface); }
.method-sign { display:grid; place-items:center; width:32px; height:32px; border-radius:6px; background:#e6eff6; color:var(--lecture-blue); font-size:23px; font-weight:750; }
.method-card h2 { font-size:19px; }
.method-card p { margin:3px 0 0 !important; color:var(--lecture-muted); font-size:15px; }
</style>
