<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { sameColorCue } from '../lesson/calculations.js'

// Orthographic projection of three vertical planes. HTML/SVG text stays upright.
const { hidden, cue } = sameColorCue(0, 0)
const at = (x, y, z = 0) => [127 + 269*x + 53*z, 119 + 39*y - 11*z - 3*x]
const xy = a => a.join(',')
const pos = a => 'translate(' + a.join(' ') + ')'
const plate = i => [[-1.78,-1],[-1.78,1],[1.78,1],[1.78,-1]].map(([y,z])=>xy(at(i,y,z))).join(' ')
const layers = ['입력층','은닉층','출력층']
const source = [-1,1].map(y=>at(0,y))
const middle = [-1,1].map(y=>at(1,y))
const output = at(2,0)
const incoming = source.flatMap((a,i)=>middle.map((b,j)=>({a,b,id:'i'+i+j})))
const outgoing = middle.map((a,i)=>({a,b:output,id:'o'+i}))
const blend = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*Math.max(0,Math.min(1,t)))
const fmt = n => String(n).replace('-','−')
const signed = n => n > 0 ? '+' + n : fmt(n)
const elapsed = ref(1)
let raf = 0
let preference
function animate() {
  cancelAnimationFrame(raf)
  if (preference.matches) { elapsed.value = 1; return }
  const start = performance.now()
  elapsed.value = 0
  const tick = now => {
    elapsed.value = Math.min(1,(now-start)/3000)
    if (elapsed.value < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}
onMounted(()=>{ preference = matchMedia('(prefers-reduced-motion: reduce)'); preference.addEventListener('change',animate); animate() })
onUnmounted(()=>{ cancelAnimationFrame(raf); preference?.removeEventListener('change',animate) })
</script>

<template>
<section class="neural-cue" data-neural-cue :data-complete="elapsed >= 1" aria-label="두 빨간 사과의 같은 색 단서를 만드는 작은 신경망">
  <svg viewBox="0 0 790 211" role="img" aria-label="입력층에는 빨간 사과 두 개가 0, 0으로 들어갑니다. 은닉층에서 초록 둘 단서는 0, 빨강 둘 단서는 1이 됩니다. 출력층은 두 단서를 더해 1을 냅니다.">
    <g v-for="(label,i) in layers" :key="label">
      <polygon :points="plate(i)" :class="'plate p'+i" />
      <g class="neural-grid" aria-hidden="true">
        <path v-for="y in [-1,-.5,0,.5,1]" :key="'y'+y" :d="'M'+xy(at(i,y,-1))+'L'+xy(at(i,y,1))"/>
        <path v-for="z in [-.5,0,.5]" :key="'z'+z" :d="'M'+xy(at(i,-1.78,z))+'L'+xy(at(i,1.78,z))"/>
      </g>
      <text :x="at(i,0)[0]" y="22" class="plane-name">{{ label }}</text>
    </g>
    <g class="wires" aria-hidden="true">
      <path v-for="w in incoming" :key="w.id" :d="'M'+xy(w.a)+'L'+xy(w.b)" />
      <path v-for="(w,i) in outgoing" :key="w.id" :d="'M'+xy(w.a)+'L'+xy(w.b)" :class="{active:i===1}" />
      <template v-if="elapsed > 0 && elapsed < .46">
        <circle v-for="w in incoming" :key="w.id" :transform="pos(blend(w.a,w.b,elapsed/.46))" r="4.4" class="pulse" />
      </template>
      <template v-if="elapsed > .52 && elapsed < .96">
        <circle v-for="(w,i) in outgoing" :key="w.id" :transform="pos(blend(w.a,w.b,(elapsed-.52)/.44))" :r="i ? 6 : 4" :class="i ? 'pulse lit' : 'pulse'" />
      </template>
    </g>
    <g v-for="(point,i) in source" :key="i" :transform="pos(point)">
      <path d="M0 -9 Q2 -20 13 -21 Q9 -12 1 -12" fill="#477650" />
      <path d="M0 -11 C-21 -22 -25 8 -9 17 Q-5 20 0 17 Q7 21 12 15 C25 4 17 -21 0 -11" fill="#a93836" stroke="#7a2e2e"/>
      <text x="0" y="8" class="digit">0</text>
      <text x="-27" y="6" class="fruit">{{ i ? '오른쪽' : '왼쪽' }}</text>
    </g>
    <g v-for="(p,i) in middle" :key="i" :transform="pos(p)">
      <circle r="18" :class="i ? 'node on' : 'node off'"/>
      <text y="7" :class="i ? 'digit' : 'digit dark'">{{ hidden[i].value }}</text>
      <text y="-26" class="node-label">{{ i ? '빨강 둘?' : '초록 둘?' }}</text>
    </g>
    <g :transform="pos(output)">
      <circle r="25" class="node on"/><circle r="32" class="ring"/>
      <text y="8" class="digit">{{ cue }}</text><text y="57" class="node-label">같은 색 단서</text>
    </g>
  </svg>
  <div class="readout">
    <div v-for="(h,i) in hidden" :key="i" :data-hidden-unit="h.value">
      <strong>{{ i ? '빨강 둘?' : '초록 둘?' }} <span>가중치 {{ h.weights.map(signed).join(', ') }}</span></strong>
      <p>가중합 {{ h.weighted }} + 편향 ({{ signed(h.bias) }}) <b>= {{ fmt(h.pre) }}</b></p>
      <small>ReLU({{ fmt(h.pre) }}) = <b>{{ h.value }}</b></small>
    </div>
    <div class="total">
      <strong>같은 색 단서 <span>가중치 +1, +1 · 편향 0</span></strong>
      <p><b>{{ hidden[0].value }} + {{ hidden[1].value }} = {{ cue }}</b></p>
      <small>1은 같은 색, 0은 다른 색입니다.<br>아직 포장 판정은 아닙니다.</small>
    </div>
  </div>
</section>
</template>

<style scoped>
.neural-cue{font-variant-numeric:tabular-nums; color:#17334b}
.neural-cue svg{display:block;width:100%;height:212px;overflow:visible;font-family:inherit;text-anchor:middle}
.plate{stroke-width:1.4;stroke-linejoin:round}.p0{fill:#f0f5fa;stroke:#9eb4c9}.p1{fill:#eef5f7;stroke:#90b2ba}.p2{fill:#e5f3ec;stroke:#88b5a5}
.neural-grid path{stroke:#547785;stroke-width:.65;opacity:.22;fill:none}
.plane-name{fill:#243d56;font-size:19px;font-weight:730}
.wires path{stroke:#7891a4;stroke-width:2.2;fill:none}.wires path.active{stroke:#26765f;stroke-width:3.6}
.pulse{fill:#fff;stroke:#345f7a;stroke-width:2}.pulse.lit{fill:#e2fc94;stroke:#296a4b}
.node{stroke-width:2}.on{fill:#156153;stroke:#114e46}.off{fill:#ebf1f5;stroke:#708699}.ring{fill:none;stroke:#30735d;stroke-width:1.3}
.digit{font-size:22px;font-weight:780;fill:white}.digit.dark{fill:#355166}
.node-label,.fruit{fill:#233c50;font-size:16px;font-weight:660;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round}.fruit{text-anchor:end}
.readout{display:grid;grid-template-columns:1.1fr 1.1fr 1fr;gap:12px}
.readout>div{padding:7px 10px 7px 12px;border-left:2px solid #9eb8c8;background:#f4f8fa}
.readout>div.total{border-color:#27715e;background:#eff7f2}
.readout strong,.readout small{display:block}.readout strong{font-size:15px}.readout strong span{font-size:12px;color:#4b6073;font-weight:550;margin-left:.4rem}
.readout p,.readout small{font-size:14px;line-height:1.4}.readout b{color:#145d51}
@media print{.pulse{display:none}}
</style>
