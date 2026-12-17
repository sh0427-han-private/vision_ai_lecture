<template>
  <div class="inspection-options">
    <section>
      <h2>① 색 규칙</h2>
      <figure class="method-picture limits">
        <AppleView mode="mark" crop="455 158 258 151"/>
        <div class="intervals">
          <div v-for="(shift,i) in [0,9,-6]" :key="i">
            {{'RGB'[i]}}
            <svg viewBox="0 0 85 11" role="img" :aria-label="'허용 범위 안에 들어오는 ' + 'RGB'[i] + ' 값'">
              <path d="M3 5.5H82" stroke="#9fadc0" stroke-width="2"/>
              <path :d="'M'+(29+shift)+' 5.5h31'" stroke="#377b65" stroke-width="5"/>
              <circle :cx="42+shift" cy="5.5" r="4" fill="#fff" stroke="#153f54" stroke-width="1.7"/>
            </svg>
          </div>
        </div>
      </figure>
      <p>빛이 일정하면, 정해 둔 색 범위로 먼저 찾아봅니다.</p>
    </section>
    <section>
      <h2>② 기존 모델</h2>
      <figure class="method-picture candidate">
        <AppleView mode="box" crop="455 158 258 151"/>
        <div class="model-tag"><strong>저장된 모델</strong><b>→</b><span>새 사진에서 확인</span></div>
      </figure>
      <p>이미 있는 모델이 원하는 답을 내는지 확인합니다.</p>
    </section>
    <section>
      <h2>③ 추가 학습</h2>
      <figure class="method-picture">
        <div class="two-photos">
          <div><AppleView normal/><span>정상</span></div>
          <div><AppleView mode="mark"/><span>불량</span></div>
        </div>
        <div class="model-tag"><strong>사진 + 정답</strong><b>→</b><span>학습</span></div>
      </figure>
      <p>그대로 쓰기 어렵고 정답 자료가 있다면 추가로 학습합니다.</p>
    </section>
  </div>
</template>

<style scoped>
.inspection-options { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
.inspection-options section { padding:12px; border-top:3px solid #88ada9; background:var(--lecture-surface); min-width:0; }
.inspection-options h2 { font-size:19px; }
.method-picture { display:grid; grid-template-rows:1fr auto; height:167px; padding-top:9px; gap:7px; }
.method-picture > .apple-view { width:100%; height:116px; background:#e4e9e9; border-radius:5px; }
.inspection-options p { margin-top:12px !important; font-size:15px; color:var(--lecture-muted); }
.intervals { display:grid; grid-template-columns:repeat(3,1fr); font-size:12px; color:var(--lecture-accent); }
.intervals div { display:flex; align-items:center; gap:1px; }
.intervals svg { width:100%; }
.model-tag { display:flex; align-items:center; justify-content:center; gap:8px; color:var(--lecture-accent); font-size:13px; }
.model-tag b { font-size:18px; font-weight:500; }
.two-photos { display:grid; align-items:center; grid-template-columns:1fr 1fr; gap:6px; }
.two-photos > div { min-width:0; text-align:center; }
.two-photos .apple-view { width:100%; height:86px; border-radius:4px; background:#e9efec; }
.two-photos span { display:block; margin-top:4px; font-size:14px; font-weight:650; color:var(--lecture-ink); }
</style>
