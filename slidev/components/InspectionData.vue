<script setup>
// Separate examples: this tab is available before the brightness quiz is revealed.
const normals = [
  { id: 'light', fill: '#c4d4de' },
  { id: 'dark', fill: '#8cabb8' },
]
const samples = [{ id: 'chip', fill: '#c4d4de', chipped: true }, ...normals]
</script>

<template>
  <section class="data-choices" aria-label="검사 자료에 따라 방법 고르기">
    <h2>고리 가장자리가 깨졌는지 검사하려면 어떤 자료가 필요할까요?</h2>
    <div class="data-columns">
      <article>
        <h3>정상·불량 정답이 있어요</h3>
        <div class="samples">
          <figure v-for="part in samples" :key="part.id">
            <InspectionRing :fill="part.fill" :chipped="part.chipped" />
            <figcaption>{{ part.chipped ? '불량' : '정상' }}</figcaption>
          </figure>
        </div>
        <strong>구별할 단서를 배워요</strong>
        <p>조명과 각도가 다양한 사진에 같은 기준으로 정답을 붙여 분류를 학습합니다.</p>
      </article>
      <article>
        <h3>정상 사진만 있어요</h3>
        <div class="samples">
          <figure v-for="part in normals" :key="part.id">
            <InspectionRing :fill="part.fill" />
            <figcaption>정상</figcaption>
          </figure>
          <figure class="unknown">
            <div>?</div><figcaption>새 부품</figcaption>
          </figure>
        </div>
        <strong>낯선 후보를 골라요</strong>
        <p>낯설어도 불량은 아닐 수 있어요. 실제 불량 사례가 있어야 놓친 비율을 확인할 수 있습니다.</p>
      </article>
      <article>
        <h3>대표 사진이 부족해요</h3>
        <div class="samples">
          <svg viewBox="0 0 200 70" role="img" aria-label="눈금과 양쪽 경계를 기준으로 깨진 부분의 폭을 재는 예">
            <rect x="10" y="4" width="180" height="25" rx="4" fill="#dceaf5" stroke="#6290af"/>
            <path v-for="n in 17" :key="n" :d="'M' + (10 + n * 10) + ' 29v-' + (n % 5 ? 8 : 16)" stroke="#315776" stroke-width="2"/>
            <path d="M10 44H70L85 60L114 55L130 44H190V68H10Z" fill="#bbcdd6"/>
            <path d="M70 29V60M130 29V60" stroke="#a34e19" stroke-dasharray="3 2"/>
            <path d="M70 37H130M75 34L70 37L75 40M125 34L130 37L125 40" stroke="#a34e19" fill="none" stroke-width="2"/>
          </svg>
        </div>
        <strong>모으면서 직접 재 봐요</strong>
        <p>조건별로 사진을 모읍니다. 촬영이 안정적이고 치수 규격이 명확하면 측정 규칙부터 시험합니다.</p>
      </article>
    </div>
    <aside>어디까지 허용할지는 현장에서 정합니다. 고른 방법은 기준을 정할 때 쓰지 않은 새 부품으로 검증합니다.</aside>
  </section>
</template>

<style scoped>
.data-choices { display: grid; gap: 10px; }
.data-choices h2 { text-align: center; font-size: 20px; }
.data-columns { display: grid; gap: 13px; grid-template-columns: repeat(3, minmax(0,1fr)); }
.data-columns article { padding: 10px 13px; border-top: 3px solid #86abc3; background: var(--lecture-surface); }
.data-columns h3, .data-columns strong { display: block; font-size: 16px; font-weight: 730; }
.data-columns strong { color: var(--lecture-accent); }
.samples { display: flex; justify-content: center; align-items: center; height: 76px; gap: 5px; }
.samples figure { flex: 1; text-align: center; }
.samples figure svg, .unknown div { height: 39px; margin-inline: auto; }
.samples figcaption { margin-top: 2px; font-weight: 650; }
.unknown div { background: #e2ecf6; border-radius: 6px; color: #48647b; font-size: 24px; font-weight: 700; }
.samples > svg { height: 67px; width: auto; }
.data-columns p { margin-top: 4px; color: var(--lecture-muted); font-size: 14px; }
.data-choices aside { font-size: 15px; font-weight: 660; color: #255962; padding: 8px 13px; border-left: 3px solid #548f84; background: #edf6f3; }
</style>
