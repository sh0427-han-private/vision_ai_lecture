<script setup>
import { inputs, kernels, outputs, centerResponses } from '../lesson/channel-demo.js'
const bands = ['R','G','B']
const inks = ['#9d3034','#13724f','#254e93']
const channels = ['오른쪽 − 왼쪽', '아래 − 위']
const weight = (i,n) => kernels[i][Math.floor((n-1)/3)][(n-1)%3]
const peak = Math.max(...outputs.flat(2))
const coords = (dy=0) => bands.map((_,i) => 'translate('+(55+31*i)+' '+(42+30*(2-i)+dy)+')')
</script>

<template>
  <figure class="channel-filters">
    <svg viewBox="0 0 872 301" role="img" aria-label="RGB의 같은 3×3 공간 위치를 읽습니다. 3×3×3 필터 A와 B로 각각 계산하면 출력 A 하나, 출력 B 하나가 생깁니다.">
      <g class="top-label">
        <text x="156" y="28">RGB 세 채널</text>
        <text x="440" y="28">RGB를 모두 읽는 필터 두 개</text>
        <text x="749" y="28">출력 특징 맵 두 장</text>
      </g>
      <g v-for="b in [2,1,0]" :key="b" :transform="coords(28)[b]">
        <rect x="-3" y="-3" width="127" height="127" rx="6" fill="#fff" :stroke="inks[b]" stroke-width="1.2"/>
        <g v-for="(row,y) in inputs[b]" :key="y">
          <rect v-for="(v,x) in row" :key="x" :x="x*24" :y="y*24" width="22" height="22" :fill="inks[b]" :opacity=".08+v/185*.8"/>
        </g>
        <rect x="23" y="23" width="72" height="72" fill="none" stroke="#2a3355" stroke-width="2.4" stroke-dasharray="6 3"/>
      </g>
      <g v-for="(b,i) in bands" :key="b">
        <circle :cx="94+56*i" cy="257" r="13" :fill="inks[i]"/>
        <text :x="94+56*i" y="263" class="band-label">{{ b }}</text>
      </g>
      <text x="156" y="290">같은 위치의 3×3 창</text>

      <path d="M247 147h45m-4 0 12 0 15-64h23m-38 64 15 64h23" fill="none" stroke="#648098" stroke-width="2"/>
      <path d="M331 78l8 5-8 5m0 118 8 5-8 5" fill="none" stroke="#648098" stroke-width="2"/>
      <g v-for="(channel,i) in channels" :key="i" :transform="'translate(0 '+(i*123)+')'">
        <g v-for="b in [2,1,0]" :key="b" :transform="'translate('+(357+b*17)+' '+(51+(2-b)*9)+')'">
          <rect x="-2" y="-2" width="55" height="55" rx="3" fill="#fff" :stroke="inks[b]"/>
          <g v-for="n in 9" :key="n" :transform="'translate('+(n-1)%3*17+' '+Math.floor((n-1)/3)*17+')'">
            <rect width="16" height="16" :fill="inks[b]" :opacity="weight(i,n) === 0 ? .07 : .25"/>
            <text v-if="b===0" x="8" y="12" class="weight">{{ weight(i,n) < 0 ? '−' : weight(i,n) === 0 ? '0' : '+' }}</text>
          </g>
        </g>
        <text x="490" y="82" class="main-label">필터 {{'AB'[i]}}</text>
        <text x="490" y="105">3×3×3</text>
        <path d="M562 90H654m-9-5 9 5-9 5" stroke="#648098" stroke-width="2" fill="none"/>
        <g :data-output-map="'AB'[i]" transform="translate(665 56)">
          <rect x="-3" y="-3" width="77" height="77" rx="5" fill="#fff" stroke="#96b5c8"/>
          <g v-for="(row,y) in outputs[i]" :key="y">
            <rect v-for="(v,x) in row" :key="x" :x="x*24" :y="y*24" width="22" height="22" fill="#155d64" :opacity=".09+.89*v/peak"/>
          </g>
          <rect x="23" y="23" width="24" height="24" fill="none" stroke="#ffdb78" stroke-width="3"/>
        </g>
        <text x="580" y="147" class="sum" :data-channel-sum="i">
          <tspan v-for="(part, c) in centerResponses[i]" :key="c" :fill="inks[c]">{{ c ? ' + ' : '' }}{{ bands[c] }} {{ part }}</tspan>
          <tspan> = {{ outputs[i][1][1] }}</tspan>
        </text>
        <text x="788" y="81" class="main-label">특징 맵 {{'AB'[i]}}</text>
        <text x="787" y="103">{{ channels[i] }}</text>
      </g>
      <text x="437" y="290">가상 입력 · 점선 안의 채널별 계산값</text>
      <text x="750" y="290">노란 테두리 = 가운데 칸</text>
    </svg>
  </figure>
</template>

<style scoped>
.channel-filters { background:#f6f9fd; border-radius:7px; }
.channel-filters svg { width:100%; display:block; height:306px; }
.channel-filters text { text-anchor:middle; font-size:15px; fill:var(--lecture-muted); font-family:var(--lecture-font); }
.top-label text { font-size:20px; font-weight:740; fill:var(--lecture-ink); }
.channel-filters .main-label { font-size:17px; font-weight:710; fill:var(--lecture-ink); }
.channel-filters .sum { font-size:17px; font-weight:700; }
.channel-filters .weight { font-size:12px; font-weight:700; }
.channel-filters .band-label { fill:white; font-size:16px; font-weight:750; }
</style>
