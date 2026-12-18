<script setup>
import { useId } from 'vue'
import { features,rows } from '../lesson/dense-example.js'
const xs=features.map((v,i)=>26+i*25)
const outputs=[{x:95,y:95},{x:344,y:95}]
const marker=useId()
const signed=v=>v<0?'(−'+(-v)+')':v
</script>
<template>
 <figure class="dense-network" aria-label="설명용 숫자: 특징 16개에서 정상·불량 두 점수로 가는 완전연결층">
  <svg viewBox="0 0 435 116" role="img" aria-label="위에 늘어선 특징 16개 각각이 아래 두 출력에 모두 연결됩니다. 점선은 예시에서 기여가 0인 연결입니다.">
   <defs><marker :id="marker" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L8 4L0 8" fill="#386c80"/></marker></defs>
   <g v-for="(row,k) in rows" :key="row.label">
    <line v-for="(x,i) in xs" :key="i" :data-dense-edge="i+'-'+k" :x1="x" y1="30" :x2="outputs[k].x" y2="77" :stroke="i>1?'#788d9b':k===0?'#166699':'#a44913'" :stroke-width="i>1?1.2:2.7" :stroke-dasharray="row.weights[i]===0?'3 2':undefined" :marker-end="i<2?'url(#'+marker+')':undefined"/>
   </g>
   <g v-for="(x,i) in xs" :key="i" text-anchor="middle"><circle :cx="x" cy="21" r="10" :fill="i<2?'#d1e9f0':'white'" stroke="#78929d"/><text :x="x" y="26" class="small">{{features[i]}}</text></g>
   <g v-for="(row,i) in rows" :key="row.label"><circle :cx="outputs[i].x" cy="94" r="17" :fill="i===0?'#1a6281':'#9e431c'"/><text :x="outputs[i].x" y="101" text-anchor="middle" class="score">{{row.score}}</text><text :x="outputs[i].x+23" y="101" class="name">{{row.label}}</text></g>
  </svg>
  <div class="math"><b>같은 평균값 16개 → 서로 다른 두 점수</b><span v-for="row in rows" :key="row.label">{{row.label}}: 2×{{signed(row.weights[0])}} + 1×{{signed(row.weights[1])}} + 편향 {{row.bias}} = <strong>{{row.score}}</strong></span><small>설명용 숫자 · 나머지 14개 입력은 0 · 학습값 (16+1)×2 = 34개</small></div>
 </figure>
</template>
<style scoped>
.dense-network{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:14px;background:#f5f8fb;border-top:1px solid #c6d8e3;padding:1px 9px;color:#183c4f}.dense-network svg{width:100%;height:105px;display:block}.small{font-weight:650;font-size:14px;fill:#274956}.score{font-size:19px;fill:#fff;font-weight:750}.name{font-size:17px;font-weight:700;fill:#244959}.math{display:grid;line-height:1.26;gap:2px;font-size:16px}.math small{font-size:13px;color:#375263}
</style>
