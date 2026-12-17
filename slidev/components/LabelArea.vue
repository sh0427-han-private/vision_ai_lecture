<script setup>
import {computed} from 'vue'
import {areaPatch} from '../lesson/label-area.js'
const props = defineProps({mode:String})
const heading = computed(() => ({
  photo:'라벨만으로는 위치를 모릅니다.',
  box:'박스 안 25칸 · 정상 픽셀도 포함',
  mask:'결함에 속한 픽셀 13칸만 셉니다.',
})[props.mode] || '반점 근처를 7×7칸으로 단순화했습니다.')
</script>

<template>
  <figure class="label-area" :data-label-demo="mode || 'none'">
    <svg viewBox="0 0 127 127" role="img" :aria-label="heading + ' 예시 도식이며 실제 사과 면적이 아닙니다.'">
      <rect x="1" y="1" width="125" height="125" rx="3" fill="#d8e6ed"/>
      <rect v-for="p in areaPatch" :key="p.y*7+p.x" :x="2+p.x*18" :y="2+p.y*18" width="16" height="16" rx="1"
        :fill="mode==='mask' && p.defect ? '#126760' : mode==='box' && p.box ? '#f2c68d' : '#f2f6f8'"
        :data-defect-cell="mode==='mask' && p.defect ? '' : undefined"/>
      <rect v-if="mode==='box'" x="19" y="19" width="90" height="90" rx="2" fill="none" stroke="#9f4e26" stroke-width="2"/>
      <rect v-if="mode==='mask'" data-label-reference-box x="19" y="19" width="90" height="90" rx="2" fill="none" stroke="#9f4e26" stroke-width="2" stroke-dasharray="5 3"/>
    </svg>
    <figcaption><b>{{ heading }}</b><span>{{ mode === 'mask' ? '점선: 앞에서 본 같은 박스' : '설명용 픽셀 그림' }}</span></figcaption>
  </figure>
</template>

<style scoped>
.label-area { display:grid; grid-template-columns:126px 1fr; align-items:center; gap:14px; padding:8px 12px; background:#f1f7fb; border-radius:5px }
.label-area svg { width:100%; }
.label-area b { display:block; color:#154e51; font-size:17px }
.label-area span { display:block; margin-top:5px; font-size:13px; color:var(--lecture-muted) }
</style>
