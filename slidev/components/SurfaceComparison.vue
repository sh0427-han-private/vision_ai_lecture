<script setup>
import { surfaceExamples } from '../lesson/apple-inspection.js'
</script>

<template>
  <section class="surface-comparison" aria-label="같은 사과와 같은 위치: 기준, 반사, 찍힘 비교" data-controlled-apple>
    <div class="surface-grid">
      <figure v-for="sample in surfaceExamples" :key="sample.surface" :data-case="sample.surface">
        <div class="case-title">
          <h2>{{ sample.title }}</h2>
          <span class="decision" :class="{ defective: sample.defective }">{{ sample.defective ? '불량' : '정상' }}</span>
        </div>
        <div class="views">
          <div class="wide-view">
            <AppleSurface :surface="sample.surface" marked/>
            <span>사과 전체</span>
          </div>
          <div class="closeup">
            <AppleSurface :surface="sample.surface" closeup/>
            <span>점선 안 확대</span>
          </div>
        </div>
        <figcaption>{{ sample.detail }}</figcaption>
      </figure>
    </div>
    <p class="surface-note"><strong>밝기만으로는 구별하기 어렵습니다.</strong> 반사도 픽셀을 바꾸므로 주변의 무늬와 껍질 경계까지 살펴봅니다.</p>
  </section>
</template>

<style scoped>
.surface-comparison { display: grid; gap: 12px; }
.surface-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; }
.surface-grid figure { padding: 10px 9px; border-top: 3px solid #83a9bb; background: var(--lecture-surface); }
.surface-grid figure:last-child { border-color: #b8794d; }
.case-title { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin: 0 2px 8px; }
.case-title h2 { font-weight: 740; font-size: 18px; }
.decision { padding: 0 8px; color: #215b54; background: #dbeee9; font-size: 14px; font-weight: 740; border-radius: 3px; }
.decision.defective { color: #783e19; background: #f6e1d3; }
.views { display: grid; grid-template-columns: 1.22fr 1fr; gap: 5px; text-align: center; align-items: end; }
.views svg { width: 100%; height: auto; display: block; }
.views span { font-size: 13px; color: var(--lecture-muted); }
.closeup svg { outline: 1px solid #708b9c; outline-offset: -1px; }
.surface-grid figcaption { border-top: 1px solid var(--lecture-line); text-align: center; margin-top: 8px; padding-top: 6px; font-size: 15px; }
.surface-note { background: #edf6f3; color: var(--lecture-accent); border-left: 3px solid #77a9a3; font-size: 16px; padding: 6px 10px; }
</style>
