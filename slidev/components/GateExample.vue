<script setup>
import { useId } from 'vue'
const arrow=useId()
</script>
<template>
 <figure class="gate" data-perceptron-graph>
  <div class="story"><b>오늘의 포장 규칙</b><span>사과 두 개가 모두 초록이면 포장합니다. 둘 다 초록이면 점수 0.8 → 포장.</span></div>
  <svg viewBox="0 0 860 215" role="img" aria-label="인공 뉴런 하나. 왼쪽의 초록 1과 빨강 0은 각각 가중치 1인 선을 따라 합쳐지고, 편향 −1.2를 더하면 점수는 −0.2입니다. 0 미만이므로 포장하지 않습니다.">
   <defs><marker :id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8" fill="#326a82"/></marker></defs>
   <g class="links" :marker-end="'url(#'+arrow+')'"><path d="M154 37L375 94"/><path d="M154 108H373"/><path data-bias-edge d="M154 178L376 122" stroke-dasharray="5 4"/><path d="M450 108H670"/></g>
   <g text-anchor="middle">
    <g v-for="(v,i) in [{name:'초록 x₁',value:1,y:37,fill:'#487f40'},{name:'빨강 x₂',value:0,y:108,fill:'#ab4941'},{name:'상수',value:1,y:178,fill:'#546778'}]" :key="v.name" :data-gate-input="i<2?i:undefined">
     <text x="61" :y="v.y+6">{{v.name}}</text><circle cx="130" :cy="v.y" r="24" :fill="v.fill"/><g v-if="i&lt;2" :transform="'translate(130 '+(v.y-21)+')'"><path d="M0 2Q2 -4 0 -8" fill="none" stroke="#654735" stroke-width="2.6"/><path d="M1 -2Q3 -12 14 -9Q11 -2 1 -2" fill="#4e783b"/></g><text class="white big" x="130" :y="v.y+8">{{v.value}}</text>
    </g>
    <g class="wire-label"><text x="263" y="51">w₁ = 1</text><text x="263" y="99">w₂ = 1</text><text x="263" y="174">b = −1.2</text></g>
    <circle cx="410" cy="108" r="35" fill="#e1eef4" stroke="#346c87" stroke-width="3"/><text class="big" x="410" y="117">Σ</text>
    <text x="410" y="171">점수 −0.2</text><text class="wire-label" x="560" y="92">0 이상이면 1</text>
    <circle data-hard-threshold cx="707" cy="108" r="31" fill="#164860"/><text class="white big" x="707" y="117">0</text>
    <text class="big" x="707" y="171">포장 제외</text>
   </g>
  </svg>
  <figcaption><b>인공 뉴런 하나</b> · z = w₁x₁ + w₂x₂ + b = 1 × 1 + 0 × 1 − 1.2 = −0.2. 입력이 모두 0이면 시작 점수는 −1.2입니다.</figcaption>
 </figure>
</template>
<style scoped>
.gate{color:#17354a}.story{display:flex;align-items:center;gap:14px;font-size:19px}.story b{color:#176653}.gate svg{display:block;width:100%;height:228px}.links{stroke:#326a82;fill:none;stroke-width:3}.gate text{fill:#17354a;font-family:inherit;font-size:20px;font-weight:650}.gate .big{font-size:24px;font-weight:800}.gate .white{fill:white}.wire-label{paint-order:stroke;stroke:white;stroke-width:7px;stroke-linejoin:round}.gate figcaption{border-top:1px solid #b5cbd5;padding-top:8px;color:#284b5f}
</style>
