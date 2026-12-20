<script setup>
import { studySplit } from '../lesson/teaching-visual-values.js'
</script>

<template>
  <figure class="study-split">
    <p>가상 예시 · 한 칸은 사진 10장입니다. 같은 사과는 한 집합에만 넣습니다.</p>
    <div class="split-tiles">
      <section v-for="part in studySplit" :key="part.name" :data-study-split="part.tone">
        <h2>{{ part.name }} <strong>{{ part.samples }}장</strong></h2>
        <div class="tile-field" :style="{ '--tile-columns': part.columns }" aria-hidden="true">
          <i v-for="tile in part.tiles" :key="tile" class="split-tile"/>
        </div>
        <p>{{ part.tone === 'validation' ? '모델·알림 기준 선택' : part.tone === 'test' ? '고정 기준으로 평가' : part.role }}</p>
      </section>
    </div>
  </figure>
</template>

<style scoped>
.study-split { padding-block: 12px; }
.study-split > p { font-size: 15px; color: var(--lecture-muted); margin-bottom: 14px; }
.split-tiles { display: grid; grid-template-columns: 14fr 3fr 3fr; gap: 15px; }
.split-tiles section { --tile-color: #257d73; color: var(--tile-color); display: grid; gap: 10px; }
.split-tiles [data-study-split='validation'] { --tile-color: #416eac; }
.split-tiles [data-study-split='test'] { --tile-color: #89552e; }
.split-tiles h2 { color: var(--tile-color); font-size: 17px; }
.split-tiles h2 strong { white-space: nowrap; }
.split-tiles section > p { color: var(--lecture-ink); font-size: 14px; font-weight: 620; }
.tile-field { display: grid; grid-template-columns: repeat(var(--tile-columns), minmax(0, 1fr)); grid-template-rows: repeat(5, 22px); gap: 4px; }
.split-tile { background: var(--tile-color); opacity: .82; border-radius: 2px; }
</style>
