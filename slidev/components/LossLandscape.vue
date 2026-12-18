<script setup>
import {computed,ref,watch,onBeforeUnmount,useId} from 'vue'
import {loss,project,path,pts,faces,mesh,slice,floor,base} from '../lesson/loss-landscape.js'
const props=defineProps({step:{type:Number,required:true}})
const selected=computed(()=>Math.max(1,Math.min(3,props.step)))
const current=ref(path[0].w)
let raf=0
watch(selected,(n,previous)=>{
 if(typeof window==='undefined')return
 cancelAnimationFrame(raf)
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){current.value=path[n].w;return}
 const begin=previous===undefined?path[n-1].w:current.value,end=path[n].w;current.value=begin;const start=performance.now()
 const tick=now=>{const k=Math.min(1,Math.max(0,(now-start)/1550)),s=k*k*(3-2*k);current.value=begin+(end-begin)*s;if(k<1)raf=requestAnimationFrame(tick)}
 raf=requestAnimationFrame(tick)
},{immediate:true,flush:'post'})
onBeforeUnmount(()=>cancelAnimationFrame(raf))
const dot=computed(()=>project(current.value,0))
const trail=computed(()=>pts(Array.from({length:46},(_,i)=>project(path[0].w+(current.value-path[0].w)*i/45,0))))
const id=useId(), p=project,pair=(a,b)=>pts([a,b]), zero=p(2,0)
const axes=[[p(0,-.85,0),p(4,-.85,0)],[p(0,-.85,0),p(0,-.85,10.5)],[p(3.36,-.85,0),p(3.36,.97,0)]]
const f=n=>Number(n.toFixed(6)).toString()
</script>
<template>
 <section class="land" :data-valley-step="selected" aria-label="같은 입력과 정답에서 가중치와 편향을 바꿔 본 3차원 손실 지형">
  <svg viewBox="55 48 755 321" role="img" aria-label="가로는 가중치 W, 깊이는 편향 b, 높이만 손실입니다. 고정한 b=0의 파란 선에서 주황 점이 내려가며, 녹색 점선은 손실 0인 모든 조합입니다.">
   <defs><marker :id="id" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8" fill="#294557"/></marker></defs>
   <polygon :points="base" fill="#edf2f5" stroke="#cbd9e1"/><polygon v-for="(face,i) in faces" :key="i" :points="face.v" :fill="face.fill" :stroke="face.fill" stroke-width=".55"/>
   <polyline v-for="(m,i) in mesh" :key="'m'+i" :points="m" fill="none" stroke="#829ca9" stroke-opacity=".72"/>
   <polyline :points="slice" class="under"/><polyline :points="slice" class="track"/>
   <polyline :points="floor" class="under"/><polyline :points="floor" class="minimum"/>
   <polyline v-for="(ab,i) in axes" :key="'a'+i" :points="pair(...ab)" class="axis" :marker-end="'url(#'+id+')'"/>
   <g class="tick"><text v-for="h in [0,3,6,9]" :key="h" x="89" :y="p(0,-.85,h)[1]+5" text-anchor="end">{{h}}</text>
    <text v-for="x in [0,1,2,3]" :key="x" :x="p(x,-.85,0)[0]" :y="339" text-anchor="middle">{{x}}</text>
    <text v-for="d in [-.8,0,.8]" :key="d" :x="p(3.36,d,0)[0]+8" :y="p(3.36,d,0)[1]+(d&lt;0?18:10)">{{d===0?'0':d>0?'+0.8':'−0.8'}}</text></g>
   <g class="axisnames"><text x="96" y="117">손실 L</text><text x="693" y="352">가중치 W</text><text x="699" y="220">편향 b</text></g>
   <circle :cx="zero[0]" :cy="zero[1]" r="7" fill="white" stroke="#00786c" stroke-width="2.6"/>
   <polyline :points="trail" class="trail"/>
   <circle :cx="p(.5,0)[0]" :cy="p(.5,0)[1]" r="5" fill="white" stroke="#b64f1d" stroke-width="2"/>
   <polyline :points="pts([dot,p(current,0,0),p(current,-.85,0)])" fill="none" stroke="#936846" stroke-width="1.4" stroke-dasharray="3 3" aria-hidden="true"/>
   <circle :cx="p(current,-.85,0)[0]" cy="318" r="3.5" fill="#aa4a18" />
   <text :x="p(current,-.85,0)[0]" y="360" class="w-reading" text-anchor="middle">W {{Number(current.toFixed(3))}}</text>
   <circle :cx="dot[0]" :cy="dot[1]" r="8" fill="#c34412" stroke="white" stroke-width="3" data-loss-point/>
  </svg>
  <div class="key">
   <b class="live">● 같은 입력 2 · 정답 4</b>
   <span>파란 선: <strong>b = 0 고정</strong></span>
   <span>주황 점: 현재 가중치 위치</span>
   <span>점선: 손실이 0인 바닥</span>
   <div class="number"><b>{{selected}}번째 갱신</b><span>W {{f(path[selected-1].w)}} → {{f(path[selected].w)}}</span><strong>L {{f(path[selected-1].l)}} → {{f(path[selected].l)}}</strong></div>
  </div>
 </section>
</template>
<style scoped>
.land{display:grid;grid-template-columns:minmax(0,2.9fr) minmax(0,1fr);gap:10px;align-items:center;color:#17354a}.land svg{width:100%;height:258px;background:#f5f8fb;border-radius:6px}.under,.track,.minimum,.axis,.trail{fill:none;stroke-linejoin:round;stroke-linecap:round}.under{stroke:white;stroke-width:6}.track{stroke:#23628a;stroke-width:3.8}.minimum{stroke:#00786c;stroke-width:3.7;stroke-dasharray:6 4}.axis{stroke:#294557;stroke-width:2}.tick{fill:#375064;font-size:17px}.w-reading{font-size:16px;font-weight:720;fill:#94461b}.axisnames{font-size:21px;fill:#17354a;font-weight:750}.trail{stroke:#bd5020;stroke-width:3}.key{display:grid;gap:6px;font-size:15px;line-height:1.32}.key .live{color:#1c455b}.number{display:grid;gap:6px;margin-top:5px;padding:9px 8px;border-left:3px solid #bd5020;background:#fff3e9;font-variant-numeric:tabular-nums}.number strong{color:#9b3e12}
</style>
