<script setup>
import { computed, useId } from 'vue'
import { oneWeightTrace } from '../lesson/weight-trace.js'

const props = defineProps({ phase: { type: Number, required: true } })
const t = oneWeightTrace()
const fmt = n => Number(n.toFixed(2)).toString().replace('-', '−')
const [x, w, pred, loss] = [66, 290, 517, 738]
const positions = [x,w,pred,loss]
const names = ['입력 x', '연결 가중치 W', '예측 ŷ', '제곱 손실 L']
const steps = ['예측과 비교', '기울기 역전파', '가중치 갱신', '같은 입력 재계산']
const titles = ['입력 2를 넣었는데, 왜 손실이 9일까요?', '어느 쪽으로 바꾸면 덜 틀릴까요?', '이제 가중치만 한 걸음 움직입니다', '같은 2를 다시 넣으면 무엇이 달라질까요?']
const intro = ['순전파 · 앞으로 계산', '역전파 · 기울기 계산', '옵티마이저 · 기본 SGD', '다시 순전파']
const details = [
  '2에 가중치 0.5를 곱하면 예측은 1. 정답 4와의 차이 −3을 제곱하면 손실은 9입니다.',
  '되돌아가는 건 입력이나 오차가 아니라 손실의 기울기예요. 예측에서 구한 −6에 입력 2를 곱하면 W 쪽은 −12입니다.',
  '기울기가 음수라 W를 조금 키우면 손실이 줄어듭니다. 앞에서 비교한 두 학습률 중 0.10을 씁니다.',
  '정답은 여전히 4입니다. 새 W로 다시 예측한 3.4가 아까의 1보다 정답에 가까워졌어요.'
]
const rep = computed(() => props.phase === 3 ? t.after : t.before)
const values = computed(() => [t.input, props.phase >= 2 ? t.after.weight : t.before.weight, rep.value.predicted, rep.value.loss].map(fmt))
const id = useId()
const spans = [[x+35,w-38], [w+38,pred-35], [pred+35,loss-36]]
const math = computed(() => [
  ['예측 = 2 × 0.5 = 1', '손실 = (1 − 4)² = 9'],
  ['예측에 대한 손실의 기울기: ∂L/∂ŷ = 2 × (1 − 4) = −6', 'W에 대한 손실의 기울기: ∂L/∂W = −6 × 2 = −12'],
  ['새 W = 현재 W − 학습률 × 가중치의 기울기', '0.5 − 0.10 × (−12) = 1.7'],
  ['예측: 1 → 3.4', '손실: 9 → 0.36']
][props.phase])
const packets = computed(() => props.phase === 1
  ? [{a:loss-34,b:pred+30,label:fmt(t.outputGradient)},{a:pred-32,b:w+38,label:fmt(t.weightGradient)}]
  : props.phase === 2 ? [] : spans.map(([a,b],i)=>({a,b,label:[fmt(t.input),fmt(rep.value.predicted),fmt(rep.value.predicted)][i]})))
const projection = cx => `M${cx-38} 65 l65 -14 17 13 v78 l-65 14 -17 -13 z`
</script>

<template>
  <section class="trace" :data-weight-phase="phase" :aria-label="steps[phase]">
    <div class="rail" aria-label="한 번 학습하는 순서">
      <span v-for="(s,i) in steps" :key="s" :class="{selected:i===phase}" :aria-current="i===phase?'step':undefined">{{ i+1 }} · {{ s }}</span>
    </div>
    <h2>{{ titles[phase] }}</h2>
    <svg class="graph" viewBox="0 0 815 189" role="img" :aria-label="details[phase]">
      <defs>
        <marker v-for="(ink,key) in {f:'#2b7278',b:'#9a481d'}" :id="id+key" :key="key" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10Z" :fill="ink"/>
        </marker>
      </defs>
      <g v-for="(pos,i) in positions" :key="phase+':'+i" text-anchor="middle">
        <path :d="projection(pos)" class="plate"/>
        <path :d="'M'+(pos-38)+' 65 l17 13 65 -14 M'+(pos-21)+' 78 v78'" class="rim"/>
        <text :x="pos" y="29" class="label">{{ names[i] }}</text>
        <circle :cx="pos" cy="106" r="30" :class="['node', {accent:i===1,changing:i===1 && phase===2}]" />
        <text :x="pos" y="114" :class="['digit',{white:i===1, arrives:(phase===0 || phase===3) && i>1}]" :style="{'--wait':(i===2?1.52:2.28)+'s'}" :data-trace-value="i">{{ values[i] }}</text>
        <text :x="pos" y="181" class="sub">{{ ['바꾸지 않아요',phase===2?'0.5 → 1.7':phase===1?'아직 0.5':'곱하는 수',phase===2?'직전 예측':'숫자 예측',phase===2?'직전 손실':'정답 4와 비교'][i] }}</text>
      </g>
      <g v-for="([a,b],i) in spans" :key="i">
        <path :d="'M'+a+' 106 H'+b" class="wire" :class="{back:phase===1 && i>0,quiet:phase===2 || phase===1&&i===0}"
          :marker-start="phase===1&&i>0?'url(#'+id+'b)':undefined"
          :marker-end="phase!==1 && phase!==2?'url(#'+id+'f)':undefined"/>
      </g>
      <g v-if="phase===1" text-anchor="middle" class="grad">
        <text :x="(pred+loss)/2" y="75">출력의 기울기 −6</text>
        <text :x="(w+pred)/2" y="75">가중치의 기울기 −12</text>
      </g>
      <text v-if="phase===2" :x="w" y="51" text-anchor="middle" class="update">SGD 갱신 ↓</text>
      <g :key="phase" aria-hidden="true">
        <g v-for="(p,i) in packets" :key="i" :class="['packet',{reverse:phase===1}]" :style="{'--from':p.a+'px','--to':p.b+'px','--delay': i*0.76+'s'}">
          <rect x="-15" y="90" width="30" height="26" rx="9"/><text x="0" y="109" text-anchor="middle">{{ p.label }}</text>
        </g>
      </g>
    </svg>
    <div class="readout"><b>{{ intro[phase] }}</b><span>{{ details[phase] }}</span></div>
    <div :key="phase" class="math" :class="{arrives:true}" :style="{'--wait': (phase===2?0:phase===1?1.52:2.28)+'s'}" :aria-label="math.join('; ')"><span v-for="part in math" :key="part">{{ part }}</span></div>
  </section>
</template>

<style scoped>
.trace { color:var(--lecture-ink);width:100%; }
.trace h2 {margin:7px 0 0;font-size:24px;line-height:1.3;}
.rail {display:flex;align-items:center;gap:8px;font-size:13px;font-weight:650;color:#50606b;}
.rail span {padding:3px 8px;border-bottom:2px solid #c9d2d7;}
.rail .selected {border-bottom-color:#12646b;color:#114f55;background:#e9f4f4;}
.graph {display:block;width:100%;height:177px;overflow:visible;}
.plate {fill:#f0f6f5;stroke:#aac3c4;stroke-width:1.4;} .rim {fill:none;stroke:#c1d4d3;}
.node {fill:#fff;stroke:#45646d;stroke-width:2;} .accent {fill:#25676e;stroke:#16545a;}
.changing {stroke:#a6501b;stroke-width:4;}
.graph text {font-family:inherit;fill:#253d48;} .graph .label {font-weight:750;font-size:21px;}
.graph .digit {font-size:24px;font-weight:800;} .graph .white {fill:white;}
.graph .sub {font-size:16px;fill:#425a67;} .wire {fill:none;stroke:#2b7278;stroke-width:3;}
.wire.back {stroke:#9a481d;stroke-dasharray:7 4;} .wire.quiet {stroke:#b4c4c7;stroke-width:2;}
.graph .grad text,.graph .update {fill:#8b3b13;font-size:15px;font-weight:750;}
.packet {opacity:0;animation:travel .76s linear var(--delay) 1 both;}
.packet rect {fill:#0b6770;} .packet.reverse rect {fill:#944315;} .graph .packet text {fill:white;font-size:15px;font-weight:750;}
@keyframes travel {0% {opacity:0;transform:translateX(var(--from));} 8% {opacity:1;} 88% {opacity:1;} 100% {opacity:0;transform:translateX(var(--to));}}
@keyframes arrive {from{opacity:0}to{opacity:1}}
.arrives {animation:arrive .18s ease var(--wait) both;}
@media(prefers-reduced-motion:reduce){.packet {animation:none;display:none;}.arrives {animation:none;}}
.readout {display:flex;align-items:baseline;gap:12px;padding:7px 11px;border-left:4px solid #21696f;background:#eaf4f3;font-size:16px;line-height:1.35;}
.readout b {white-space:nowrap;color:#16545a;}
.math {display:flex;gap:18px;margin:5px 0 0 15px;font-size:15px;font-weight:660;color:#394f5a;}
</style>
