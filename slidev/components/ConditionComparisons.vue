<script setup>
import { useId } from 'vue'
import { apple } from '../lesson/assets.js'

const appleMask = useId()
const outline = 'M284 231C308 150 368 109 452 104C443 97 452 90 460 92C469 94 470 101 471 105C532 103 595 119 637 157C686 200 693 276 675 345C647 447 608 487 552 507C510 525 435 521 391 506C326 484 290 408 277 347C267 310 270 275 284 231Z'
</script>

<template>
  <div class="condition-comparisons">
    <section data-condition="background">
      <h2>1. 배경만 바꿉니다</h2>
      <div class="sample-pair">
        <figure v-for="(color, i) in ['#d8e3ec', '#dce7d0']" :key="color">
          <svg viewBox="0 0 760 560" role="img" :aria-label="`같은 사과를 배경 ${i + 1}에 합성한 예`">
            <defs v-if="i === 0">
              <clipPath :id="appleMask" clipPathUnits="userSpaceOnUse"><path :d="outline"/></clipPath>
            </defs>
            <g transform="translate(-100 -32)">
              <rect x="100" y="32" width="760" height="560" :fill="color"/>
              <image width="960" height="640" :href="apple" :clip-path="`url(#${appleMask})`"/>
              <circle cx="590" cy="224" r="29" fill="none" stroke="#ffdf89" stroke-width="8"/>
            </g>
          </svg>
          <figcaption>배경 {{ i + 1 }}</figcaption>
        </figure>
      </div>
      <p>사과 픽셀과 밝기는 그대로</p>
    </section>
    <section data-condition="lighting">
      <h2>2. 밝기만 낮춥니다</h2>
      <div class="sample-pair">
        <figure v-for="(filter, i) in [undefined, 'brightness(.48)']" :key="i">
          <AppleView crop="100 32 760 560" mode="mark" :filter="filter"/>
          <figcaption>{{ i ? '화면 밝기 0.48배' : '원본 밝기' }}</figcaption>
        </figure>
      </div>
      <p>P10처럼 같은 사진을 사용</p>
    </section>
  </div>
</template>

<style scoped>
.condition-comparisons { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.condition-comparisons section { border-top: 2px solid #87a8b9; padding: 10px; background: var(--lecture-surface); }
.condition-comparisons section:last-child { border-color: #82a69a; }
.sample-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 9px; }
.sample-pair svg { display: block; width: 100%; height: auto; }
.condition-comparisons :is(p,figcaption) { font-size: 14px; }
.condition-comparisons section > p { color: var(--lecture-accent); font-weight: 690; margin-top: 10px; }
</style>
