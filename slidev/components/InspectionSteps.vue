<template>
  <figure class="inspection-steps">
    <div class="step">
      <div class="photos capture" data-capture-setup>
        <svg viewBox="0 0 163 142" role="img" aria-label="고정 카메라와 같은 조명 아래 사과를 촬영합니다.">
          <path d="M49 48L23 117H139L94 48Z" fill="#f6dd9b" fill-opacity=".45"/>
          <path d="M57 46L39 101h78L83 46Z" stroke="#4e7894" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
          <rect x="42" y="17" width="54" height="31" rx="5" fill="#dce8ef" stroke="#365e77" stroke-width="2"/>
          <path d="M53 48h32v7H53Z" fill="#426580"/>
          <circle cx="69" cy="32" r="8" fill="#3d6682"/><circle cx="69" cy="32" r="4" fill="#b7deee"/>
          <path d="M118 24l17 24M127 20l17 24" stroke="#b77829" stroke-width="5" stroke-linecap="round"/>
          <path d="M24 117h109" stroke="#738991" stroke-width="5" stroke-linecap="round"/>
          <path d="M70 97q8-8 18 0 7 10-5 19h-9q-13-4-10-13Z" fill="#b94a3c"/>
          <path d="M79 98l2-9" stroke="#63453b" stroke-width="2"/>
        </svg>
        <AppleView class="capture-result"/>
      </div>
      <h2>1 · 카메라로 찍습니다</h2>
      <figcaption>렌즈 위치와 조명을 맞춥니다.</figcaption>
    </div>
    <span aria-hidden="true">→</span>
    <div class="step">
      <div class="photos">
        <AppleView mode="mark"/>
        <span class="tag candidate">후보 위치</span>
      </div>
      <h2>2 · 후보를 좁힙니다</h2>
      <figcaption>컴퓨터가 의심 위치를 표시합니다.</figcaption>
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
.capture { display:grid; grid-template-columns:1.1fr 1fr; align-items:center; gap:4px; padding:4px 8px }
.capture > svg:first-child { width:100%; height:145px }
.capture .capture-result { width:100%; height:auto; box-shadow:0 0 0 3px white }
.inspection-steps .step h2 { margin-top:15px; font-size:19px }
.inspection-steps figcaption { margin-top:6px; font-size:15px }
.tag { position:absolute; z-index:2; bottom:8px; right:8px; padding:4px 9px; border-radius:4px; color:#153047; font-size:14px; font-weight:700 }
.candidate { background:#f9e9be }
.check { background:#d7f2e7 }
</style>
