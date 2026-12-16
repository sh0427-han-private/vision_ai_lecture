<template>
  <figure class="inspection-steps">
    <div class="step">
      <div class="photos">
        <AppleView class="back" normal/>
        <AppleView class="mid" normal/>
        <AppleView class="front"/>
      </div>
      <h2>1 · 사진이 쌓입니다</h2>
      <figcaption>서로 다른 사과 사진을 모읍니다.</figcaption>
    </div>
    <span aria-hidden="true">→</span>
    <div class="step">
      <div class="photos">
        <AppleView mode="mark"/>
        <span class="tag candidate">후보 위치</span>
      </div>
      <h2>2 · 볼 곳을 좁힙니다</h2>
      <figcaption>의심스러운 곳에 표시합니다.</figcaption>
    </div>
    <span aria-hidden="true">→</span>
    <div class="step">
      <div class="photos">
        <AppleView mode="mark" crop="423 118 337 243"/>
        <span class="tag check">사람이 확인</span>
      </div>
      <h2>3 · 반점을 확인합니다</h2>
      <figcaption>정말 결함인지 사람이 봅니다.</figcaption>
    </div>
  </figure>
</template>

<style scoped>
.inspection-steps { display:grid; grid-template-columns:1fr 24px 1fr 24px 1fr; align-items:center; gap:11px; text-align:center }
.step { min-width:0; }
.inspection-steps > span { color:var(--lecture-accent); font-size:28px }
.photos { height:169px; width:100%; position:relative; isolation:isolate; background:#edf0f1; border-radius:6px; }
.photos .apple-view { border-radius:6px; }
.photos .front,.photos .mid,.photos .back { position:absolute; border:2px solid #fff; box-shadow:0 2px 6px #32435855; width:82%; height:auto; }
.photos .back { top:1px; left:0 }
.photos .mid { top:11px; left:8% }
.photos .front { top:22px; left:16% }
.inspection-steps .step h2 { margin-top:15px; font-size:19px }
.inspection-steps figcaption { margin-top:6px; font-size:15px }
.tag { position:absolute; z-index:2; bottom:8px; right:8px; padding:4px 9px; border-radius:4px; color:#153047; font-size:14px; font-weight:700 }
.candidate { background:#f9e9be }
.check { background:#d7f2e7 }
</style>
