<template>
  <section class="inspection-overview">
    <figure>
      <h2>사진</h2>
      <AppleView />
      <figcaption>64×64 RGB로 줄일 사과 사진</figcaption>
    </figure>
    <span aria-hidden="true">→</span>
    <figure>
      <h2>무늬를 찾는 부분</h2>
      <svg viewBox="0 0 248 164" role="img" aria-label="설명용 그림. 서로 다른 무늬를 찾는 격자 두 장">
        <g v-for="k in [0,1]" :key="k" :transform="'translate(' + (27 + 71*k) + ' ' + (10 + 41*k) + ')'">
          <rect x="-7" y="-7" width="125" height="117" rx="4" fill="white" stroke="#9fbacb"/>
          <rect v-for="n in 49" :key="n" :x="(n-1)%7*16" :y="Math.floor((n-1)/7)*15" width="14" height="13" rx="1"
            :fill="k ? ([17,18,23,24,25,30,31].includes(n) ? '#127970' : '#dfeeea') : ((n+7)%8 === 0 ? '#285f99' : '#e5eef8')"/>
        </g>
      </svg>
      <figcaption>가장자리나 작은 점에 반응할 수 있습니다.</figcaption>
    </figure>
    <span aria-hidden="true">→</span>
    <figure>
      <h2>점수를 내는 부분</h2>
      <div>
        <strong>정상 점수</strong><strong>불량 점수</strong>
      </div>
      <figcaption>찾은 무늬를 모아 두 점수를 계산합니다.</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.inspection-overview { display:grid; grid-template-columns:repeat(2,1fr 34px) 1fr; align-items:center; text-align:center; gap:9px }
.inspection-overview figure { display:grid; gap:12px }
.inspection-overview h2 { font-size:19px }
.inspection-overview svg, .inspection-overview figure div { width:100%; height:166px; border-radius:5px; background:var(--lecture-surface) }
.inspection-overview figure div { display:grid; padding:21px 25px; gap:14px }
.inspection-overview strong { display:grid; align-content:center; font-size:18px; color:var(--lecture-accent); background:#e1efec; border-radius:4px }
.inspection-overview > span { font-size:30px; color:var(--lecture-accent) }
.inspection-overview figcaption { font-size:14px }
</style>
