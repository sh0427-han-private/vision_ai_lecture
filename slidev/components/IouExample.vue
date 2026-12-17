<script setup>
import { ref } from 'vue'
import { overlap } from '../lesson/calculations.js'
import { waferBoxes } from '../lesson/inspection-monitor.js'

const { target, prediction } = waferBoxes
const match = overlap(target, prediction)
const area = ref('intersection')
// Two consistently wound rectangles in the same path are filled once, even in the overlap.
const rectPath = ({x,y,width,height}) => `M${x} ${y}h${width}v${height}h-${width}Z`
const unionShape = rectPath(target) + ' ' + rectPath(prediction)
</script>

<template>
  <div class="lecture-interaction iou-example" @keydown.esc.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <figure>
      <div class="wafer-iou">
      <WaferInspectionGraphic crop defect aria-hidden="true"/>
      <svg viewBox="0 0 240 180" role="img" :aria-label="area === 'intersection' ? '두 박스에서 겹친 픽셀만 색칠했습니다.' : '정답이나 예측 박스에 속하는 픽셀을 색칠했습니다. 두 박스를 감싸는 큰 직사각형이 아닙니다.'">
        <rect v-if="area==='intersection'" data-iou-area="intersection" :x="match.x" :y="match.y" :width="match.width" :height="match.height"
          fill="#3ed4ac" fill-opacity=".63"/>
        <path v-else data-iou-area="union" :d="unionShape" fill-rule="nonzero" fill="#3ed4ac" fill-opacity=".63"/>
        <rect v-bind="target" fill="none" stroke="#b7ffea" stroke-width="4"/>
        <rect v-bind="prediction" fill="none" stroke="#ffe297" stroke-width="4" stroke-dasharray="8 4"/>
      </svg>
      </div>
      <figcaption>같은 검사 영역의 위치 예시 · 실선은 정답, 점선은 예측</figcaption>
    </figure>
    <div class="iou-calculation">
      <div class="control-row area-toggle">
        <button type="button" :aria-pressed="area==='intersection'" @click="area='intersection'">겹친 부분</button>
        <button type="button" :aria-pressed="area==='union'" @click="area='union'">두 박스가 덮은 곳</button>
      </div>
      <div class="iou-keys">
        <figure v-for="kind in ['intersection','union']" :key="kind" :data-iou-key="kind">
          <svg viewBox="78 52 100 80" aria-hidden="true">
            <rect v-if="kind==='intersection'" v-bind="{x:match.x,y:match.y,width:match.width,height:match.height}" fill="#55ad99"/>
            <path v-else :d="unionShape" fill-rule="nonzero" fill="#55ad99" />
            <rect v-bind="target" fill="none" stroke="#28516b" stroke-width="2"/>
            <rect v-bind="prediction" fill="none" stroke="#956024" stroke-width="2" stroke-dasharray="4 2"/>
          </svg>
          <figcaption><b>{{ kind==='intersection' ? match.intersection : match.union }}</b> 픽셀<br>{{ kind==='intersection' ? '둘 다 덮은 곳' : '한 번 이상 덮은 곳' }}</figcaption>
        </figure>
      </div>
      <div class="equation-panel" :data-iou="match.iou"><strong>IoU</strong><span>{{ match.intersection }} ÷ {{ match.union }} ≈ {{ match.iou.toFixed(3) }}</span></div>
    </div>
  </div>
</template>

<style scoped>
.area-toggle { margin-bottom:8px }
.wafer-iou { display:grid; }
.wafer-iou > :deep(svg) { grid-area:1/1; width:100%; height:240px; }
.iou-keys { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin-bottom:10px; }
.iou-keys figure { display:flex; gap:7px; align-items:center; min-width:0; border:1px solid #d2e1eb; border-radius:5px; padding:6px; }
.iou-keys svg { flex:none; width:54px; height:47px; }
.iou-keys figcaption { margin:0; line-height:1.24; }
</style>
