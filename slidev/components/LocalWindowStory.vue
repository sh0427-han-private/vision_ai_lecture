<script setup>
import { apple } from '../lesson/assets.js'
import { localPhotoWindows } from '../lesson/local-window.js'
</script>

<template>
  <section class="local-windows" aria-label="한 사진을 옮겨 같은 크기의 창으로 같은 반점을 살펴봅니다. 모델 출력이 아닌 설명입니다.">
    <template v-for="({ shift, x, y, size }, i) in localPhotoWindows" :key="shift">
      <aside v-if="i === 1">
        <svg viewBox="0 0 120 38" aria-hidden="true">
          <path d="M2 19H108M95 7L108 19L95 31" />
        </svg>
        <strong>같은 필터</strong>
        <AppleView crop="533 168 112 112" />
        <span>두 창 안의 무늬</span>
      </aside>
      <figure>
        <h2>{{ i === 0 ? '첫 번째 위치' : '두 번째 위치' }}</h2>
        <svg viewBox="135 52 720 520" role="img" :aria-label="i === 0 ? '첫 위치의 사과 반점을 감싼 작은 창' : '오른쪽으로 이동한 같은 사과 반점을 감싼 같은 크기의 창'">
          <image :href="apple" :x="shift" width="960" height="640" />
          <rect :x="x" :y="y" :width="size" :height="size" fill="none" stroke="#142a47" stroke-width="10" />
          <rect class="scan-window" :x="x" :y="y" :width="size" :height="size" fill="none" stroke="#ffdc75" stroke-width="6" />
        </svg>
        <figcaption>{{ i === 0 ? '작은 창 안의 색과 밝기를 읽습니다.' : '같은 필터를 다시 써서 배울 값이 줄어듭니다.' }}</figcaption>
      </figure>
    </template>
  </section>
</template>

<style scoped>
.local-windows { display: grid; grid-template-columns: 1fr 120px 1fr; gap: 22px; align-items: center; text-align: center; }
.local-windows figure { min-width: 0; display: grid; gap: 8px; justify-items: center; }
.local-windows figure svg { display: block; width: min(100%, 304px); border-radius: 6px; }
.local-windows aside { display: grid; justify-items: center; color: var(--lecture-accent); font-size: 16px; }
.local-windows aside svg { width: 100%; fill: none; stroke: currentColor; stroke-width: 2.5; }
.local-windows aside .apple-view { width:90px; height:90px; margin:8px 0; border:2px solid #dbac35; }
.local-windows aside strong { font-size: 18px; }
.local-windows figcaption { font-size: 16px; }
</style>
