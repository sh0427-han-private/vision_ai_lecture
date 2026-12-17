<script setup>
import { backdrops, shortcutScenes } from '../lesson/apple-inspection.js'
const label = defective => defective ? '불량' : '정상'
</script>

<template>
  <section class="shortcut" data-apple-shortcut aria-label="같은 사과의 학습 배경과 뒤바뀐 평가 배경 비교">
    <div class="shortcut-rule"><strong>배경만 보는 가상 규칙</strong><span>파란 배경이면 정상, 초록 배경이면 불량</span></div>
    <div class="shortcut-panels">
      <section v-for="scene in shortcutScenes" :key="scene.key" :data-scene="scene.key" class="shortcut-panel">
        <div class="shortcut-heading">
          <h2>{{ scene.title }}</h2>
          <p>{{ scene.detail }}</p>
        </div>
        <div class="shortcut-pair">
          <figure v-for="sample in scene.samples" :key="sample.surface"
            :data-apple="sample.surface" :data-background="sample.background">
            <div class="example-apple" :style="{ background: backdrops[sample.background].color }">
              <AppleSurface :surface="sample.surface" :background="backdrops[sample.background].color"/>
              <span>{{ backdrops[sample.background].label }}</span>
            </div>
            <figcaption>
              <strong>정답: {{ label(sample.defective) }}</strong>
              <span :class="{ wrong: sample.predictedDefect !== sample.defective }">
                규칙의 답: {{ label(sample.predictedDefect) }}
                <strong>({{ sample.predictedDefect === sample.defective ? '맞음' : '틀림' }})</strong>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
    <p class="shortcut-remedy"><strong>배경이 아니라 손상을 가르치려면</strong> 두 배경에서 정상과 불량을 모두 모으고, 학습에 쓰지 않은 사과로 시험합니다.</p>
  </section>
</template>

<style scoped>
.shortcut { display: grid; gap: 8px; }
.shortcut-rule { background: #eff3f6; color: #28485f; font-size: 15px; display: flex; justify-content: center; gap: 12px; padding: 5px 8px; }
.shortcut-panels { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px; }
.shortcut-panel { padding: 7px 9px; border-top: 3px solid #83a9bb; background: var(--lecture-surface); }
.shortcut-panel:last-child { border-color: #ba825a; }
.shortcut-heading { display: flex; align-items: baseline; gap: 8px; margin-bottom: 5px; }
.shortcut-heading h2 { font-size: 19px; font-weight: 740; }
.shortcut-heading p { font-size: 14px; color: var(--lecture-muted); }
.shortcut-pair { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 7px; }
.example-apple { display: grid; justify-items: center; padding-block: 2px; }
.example-apple svg { width: 116px; height: 112px; display: block; }
.example-apple span { color: #24455d; font-size: 12px; font-weight: 680; }
.shortcut-pair figcaption { display: grid; text-align: center; line-height: 1.35; font-size: 14px; padding-block: 3px; }
.shortcut-pair figcaption span { color: #275c55; font-size: 14px; }
.shortcut-pair figcaption .wrong { color: #883c1d; background: #f5e6dc; font-weight: 670; }
.shortcut-remedy { background: #edf6f3; color: var(--lecture-accent); border-left: 3px solid #77a9a3; font-size: 16px; padding: 5px 8px; }
</style>
