<script setup>
import { computed, useId } from 'vue'
import { oneWeightTrace } from '../lesson/weight-trace.js'
const props=defineProps({phase:{type:Number,required:true}})
const t=oneWeightTrace(), id=useId()
const fmt=n=>Number(n.toFixed(2)).toString().replace('-','−')
const steps=['예측과 비교','기울기 역전파','가중치 갱신','같은 입력 재계산']
const intro=['순전파 · 앞으로 계산','역전파 · 기울기 계산','옵티마이저 · 기본 SGD','다시 순전파']
const details=['2에 W를 곱해 예측하고 정답 4와 비교합니다. 여기서 뉴런은 예/아니오 대신 숫자를 그대로 냅니다.','거꾸로 계산한 −12는 지금 W를 조금 키우면 손실이 줄어든다는 뜻입니다. 아직 W는 0.5 그대로입니다.','기울기가 음수여서 W를 키웁니다. 바뀐 것은 연결 가중치뿐, 예측과 손실은 아직 직전 값입니다.','같은 입력으로 앞으로 다시 계산합니다. 새 예측 3.4는 정답 4에 더 가깝습니다.']
const math=[['예측 = 2 × 0.5 + 0 = 1','손실 = (1 − 4)² = 9'],['출력의 기울기 −6 = 2 × (1 − 4)','가중치의 기울기 −12 = −6 × 2'],['새 W = 현재 W − 학습률 × 기울기','0.5 − 0.10 × (−12) = 1.7'],['예측: 1 → 3.4','손실: 9 → 0.36']]
const rep=computed(()=>props.phase===3?t.after:t.before)
const val=computed(()=>[t.input,props.phase>=2?t.after.weight:t.before.weight,rep.value.predicted,rep.value.loss].map(fmt))
const backPaths=['M699 123 Q600 203 482 132','M430 129 Q330 188 257 107']
const tokens=computed(()=>props.phase===1?[[backPaths[0],fmt(t.outputGradient)],[backPaths[1],fmt(t.weightGradient)]]:props.phase===2?[]:[['M117 105H423',fmt(t.input)],['M489 105H685',fmt(rep.value.predicted)]])
</script>
<template>
 <section class="trace" :data-weight-phase="phase" :aria-label="steps[phase]">
  <div class="rail"><span v-for="(s,i) in steps" :key="s" :class="{selected:i===phase}" :aria-current="i===phase?'step':undefined">{{i+1}} · {{s}}</span></div>
  <svg class="graph" viewBox="0 0 838 217" role="img" :aria-label="details[phase]">
   <defs><marker v-for="(c,k) in {a:'#397691',b:'#a9471d'}" :key="k" :id="id+k" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8" :fill="c"/></marker></defs>
   <g fill="none" stroke="#397691" stroke-width="3" :marker-end="'url(#'+id+'a)'">
    <path d="M117 105H421"/><path d="M240 175L425 126" stroke="#8299a3" stroke-dasharray="4 4"/><path d="M489 105H688"/><path d="M750 44L737 68"/>
   </g>
   <g text-anchor="middle">
    <text x="84" y="43">입력 x</text><circle cx="84" cy="105" r="31" class="node"/><text x="84" y="115" class="big" data-trace-value="0">{{val[0]}}</text>
    <text x="251" y="52" class="lab">연결 가중치 W</text><text x="251" y="87" class="big hot" data-trace-value="1">{{val[1]}}</text>
    <circle cx="215" cy="182" r="20" class="bias"/><text x="215" y="189">1</text><text x="329" y="169" class="line-label">편향 b = 0</text>
    <circle cx="455" cy="105" r="32" class="unit"/><text x="455" y="116" class="big white">Σ</text><text x="455" y="48">선형 뉴런</text>
    <text x="582" y="73" class="line-label">예측 ŷ = <tspan data-trace-value="2">{{val[2]}}</tspan></text>
    <circle cx="727" cy="105" r="34" class="loss"/><text x="727" y="115" data-trace-value="3" class="big">{{val[3]}}</text>
    <text x="752" y="31" class="lab">정답 4</text><text x="727" y="173">{{phase===2?'직전 손실':'제곱 손실 L'}}</text>
   </g>
   <g v-if="phase===1" class="grad"><path v-for="p in backPaths" :key="p" :d="p" fill="none" stroke="#a9471d" stroke-width="3" stroke-dasharray="6 4" :marker-end="'url(#'+id+'b)'"/><title>출력의 기울기 −6, 가중치의 기울기 −12</title></g>
   <g v-if="phase===2" class="update"><path d="M217 99H285" stroke="#a9471d" stroke-width="4"/><text x="251" y="129" text-anchor="middle">0.5 → 1.7</text></g>
   <g :key="phase" aria-hidden="true"><g v-for="([route,v],i) in tokens" :key="i" :class="['pulse',{rev:phase===1}]" :style="{'--delay':i*.76+'s','--route':'path('+JSON.stringify(route)+')'}"><circle r="12"/><text y="5" text-anchor="middle">{{v}}</text></g></g>
  </svg>
  <div class="readout"><b>{{intro[phase]}}</b><span>{{details[phase]}}</span></div>
  <div class="math"><span v-for="s in math[phase]" :key="s">{{s}}</span></div>
 </section>
</template>
<style scoped>
.trace{color:#17354a}.rail{display:flex;gap:8px;color:#51626e}.rail span{padding:3px 7px;font-size:13px;border-bottom:2px solid #cdd9e1}.rail .selected{color:#155771;border-color:#256487;font-weight:750}.graph{width:100%;height:202px;display:block}.graph text{font-size:21px;font-weight:650;fill:#18384e}.graph .lab{font-size:18px}.graph .big{font-size:27px;font-weight:800}.graph .hot,.graph .update text{fill:#a7471e}.node,.bias,.loss{fill:#fff;stroke:#397691;stroke-width:2.4}.bias{fill:#f2f6f8;stroke:#7e95a0}.loss{fill:#edf5f4;stroke:#357675}.unit{fill:#225e79}.graph .white{fill:white}.line-label{paint-order:stroke;stroke:white;stroke-width:6px;stroke-linejoin:round}.readout{display:flex;gap:13px;font-size:16px;background:#eaf3f5;border-left:3px solid #32768b;padding:7px 11px;line-height:1.35}.readout b{white-space:nowrap}.math{display:flex;gap:21px;padding:6px 11px 0;font-size:15px}.pulse{opacity:0;offset-path:var(--route);offset-rotate:0deg;animation:flow .76s linear var(--delay) both}.pulse circle{fill:#276c82}.pulse.rev circle{fill:#a9471d}.pulse text{font-size:12px;fill:white}.graph .update text{font-size:15px}
@keyframes flow{0%{opacity:0;offset-distance:0%}12%,84%{opacity:1}100%{opacity:0;offset-distance:100%}}
@media(prefers-reduced-motion:reduce){.pulse{display:none}}
</style>
