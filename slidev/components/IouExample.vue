<script setup>
import { ref } from 'vue'
import { apple } from '../lesson/assets.js'
import { appleBoxes, overlap } from '../lesson/calculations.js'

const { target, prediction } = appleBoxes
const match = overlap(target, prediction)
const area = ref('intersection')
// Two consistently wound rectangles in the same path are filled once, even in the overlap.
const rectPath = ({x,y,width,height}) => `M${x} ${y}h${width}v${height}h-${width}Z`
const unionShape = rectPath(target) + ' ' + rectPath(prediction)
</script>

<template>
  <div class="lecture-interaction iou-example" @keydown.esc.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <figure>
      <svg viewBox="440 100 300 300" role="img" :aria-label="area === 'intersection' ? '두 박스에서 겹친 픽셀만 색칠했습니다.' : '정답이나 예측 박스에 속하는 픽셀을 색칠했습니다. 두 박스를 감싸는 큰 직사각형이 아닙니다.'">
        <image :href="apple" width="960" height="640"/>
        <rect v-if="area==='intersection'" data-iou-area="intersection" :x="match.x" :y="match.y" :width="match.width" :height="match.height"
          fill="#3ed4ac" fill-opacity=".63"/>
        <path v-else data-iou-area="union" :d="unionShape" fill-rule="nonzero" fill="#3ed4ac" fill-opacity=".63"/>
        <rect v-bind="target" fill="none" stroke="#b7ffea" stroke-width="4"/>
        <rect v-bind="prediction" fill="none" stroke="#ffe297" stroke-width="4" stroke-dasharray="8 4"/>
      </svg>
      <figcaption>실선은 정답, 점선은 예측 예시</figcaption>
    </figure>
    <div class="iou-calculation">
      <div class="control-row area-toggle">
        <button type="button" :aria-pressed="area==='intersection'" @click="area='intersection'">겹친 부분</button>
        <button type="button" :aria-pressed="area==='union'" @click="area='union'">두 박스가 덮은 곳</button>
      </div>
      <ConceptCards :items="[['교집합', '둘 다 덮은 픽셀', `${match.intersection}`], ['합집합', '한 번 이상 덮은 픽셀', `${match.union}`]]"/>
      <div class="equation-panel" :data-iou="match.iou"><strong>IoU</strong><span>{{ match.intersection }} ÷ {{ match.union }} ≈ {{ match.iou.toFixed(3) }}</span></div>
    </div>
  </div>
</template>

<style scoped>
.area-toggle { margin-bottom:8px }
</style>
