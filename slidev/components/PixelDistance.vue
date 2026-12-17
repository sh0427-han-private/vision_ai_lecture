<script setup>
import { ringExamples, size } from '../lesson/pixel-distance.js'
import { pixelGray } from '../lesson/anomaly-demo.js'

// One SVG path per shade, with no smoothing between adjacent pixel cells.
function cells(values, selected) {
  return values.map((value, i) => value === selected
    ? 'M' + (i % size) + ' ' + Math.floor(i / size) + 'h1v1h-1z' : '').join('')
}
const cards = ringExamples.map(example => ({
  ...example,
  shades: [...new Set(example.pixels)].map(gray => ({
    fill: pixelGray(gray), path: cells(example.pixels, gray),
  })),
  mask: example.changed && cells(example.changed, true),
}))
</script>

<template>
  <section class="pixel-distance" data-equal-distance>
    <h2>모든 픽셀의 차이를 숫자 하나로 나타내면 파손을 가려낼 수 있을까요?</h2>
    <div class="distance-grid">
      <figure v-for="sample in cards" :key="sample.name" :data-l2="sample.l2">
        <h3>{{ sample.name }}</h3>
        <div class="visual-pair">
          <svg class="ring-input" viewBox="0 0 16 16" role="img" :aria-label="sample.name + ' 흑백 이미지'">
            <path v-for="shade in sample.shades" :key="shade.fill" :fill="shade.fill" :d="shade.path"/>
          </svg>
          <div v-if="sample.mask" class="difference-map">
            <svg viewBox="0 0 16 16" role="img" :aria-label="'원본과 다른 ' + sample.count + '칸을 초록색으로 표시'">
              <path fill="#217a70" :d="sample.mask"/>
            </svg>
            <span>달라진 칸</span>
          </div>
        </div>
        <figcaption v-if="sample.mask">
          <p>{{ sample.count }}칸에서 밝기 차이 {{ sample.magnitude }}</p>
          <strong>√({{ sample.count }} × {{ sample.magnitude }}²) = {{ sample.l2 }}</strong>
        </figcaption>
        <figcaption v-else>
          <p>16 × 16 교육용 흑백 그림</p>
          <strong>비교 기준 · 256칸</strong>
        </figcaption>
        <span class="result" :class="{ defect: sample.status === '불량' }">{{ sample.status }}</span>
      </figure>
    </div>
    <aside>
      <strong>원본과의 거리(L2)는 모두 {{ cards[1].l2 }}이지만, 테두리가 끊긴 건 마지막 고리뿐입니다.</strong>
      <p>각 칸의 밝기 차이를 제곱해 더한 뒤 제곱근을 구합니다. 이 숫자 하나로는 어디가 달라졌는지 알 수 없습니다.</p>
    </aside>
  </section>
</template>

<style scoped>
.pixel-distance { display: grid; gap: 8px; text-align: center; }
.pixel-distance h2 { font-size: 20px; }
.distance-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.distance-grid figure { padding: 6px 8px; background: var(--lecture-surface); border-top: 3px solid #85adc5; }
.distance-grid figure:first-child { background: #eff2f5; border-color: #7e93a6; }
.distance-grid h3 { font-weight: 720; font-size: 17px; }
.visual-pair { display: flex; gap: 10px; justify-content: center; align-items: center; margin-top: 7px; }
.visual-pair svg { display: block; shape-rendering: crispEdges; }
.ring-input { width: 108px; height: 108px; }
.difference-map { font-size: 12px; font-weight: 680; color: var(--lecture-accent); }
.difference-map svg { width: 58px; height: 58px; background: #d6e6e5; margin-bottom: 4px; }
.distance-grid figcaption { font-size: 14px; }
.distance-grid strong { display: block; font-variant-numeric: tabular-nums; color: var(--lecture-ink); font-size: 16px; }
.result { display: block; margin-top: 2px; background: #dceee9; color: var(--lecture-accent); font-size: 15px; font-weight: 720; }
.result.defect { color: #843e12; background: #f7e2ce; }
figure:first-child .result { color: #475865; background: #e1e7eb; }
.pixel-distance aside { color: #255962; background: #edf6f3; padding: 6px; font-size: 17px; }
.pixel-distance aside p { color: var(--lecture-muted); font-size: 14px; }
</style>
