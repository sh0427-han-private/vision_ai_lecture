<script setup>
import { useId } from 'vue'
import { normalApple } from '../lesson/assets.js'
import { roi } from '../lesson/apple-inspection.js'

defineProps({
  surface: { type: String, required: true },
  closeup: Boolean,
  marked: Boolean,
  background: { type: String, default: '#e9edf0' },
})
const id = useId()
const frame = '0 12 320 308'
const [x, y, w, h] = roi
const labels = { intact: '온전한 사과 표면', glare: '온전한 사과에 밝은 반사가 더해짐', damage: '한 곳에 껍질이 벗겨진 찍힘이 더해짐' }
</script>

<template>
  <svg class="apple-surface" :data-surface="surface" :data-crop="closeup ? 'roi' : 'full'"
    :viewBox="closeup ? roi.join(' ') : frame" role="img"
    :aria-label="labels[surface] + (closeup ? ' · 같은 위치 확대' : '')">
    <defs>
      <clipPath :id="id+'-roi'"><rect :x="x" :y="y" :width="w" :height="h"/></clipPath>
      <radialGradient :id="id+'-reflection'">
        <stop stop-color="#fff8df" stop-opacity=".96"/>
        <stop offset=".47" stop-color="#ffedcc" stop-opacity=".64"/>
        <stop offset="1" stop-color="#ffeaca" stop-opacity="0"/>
      </radialGradient>
      <radialGradient :id="id+'-bruise'">
        <stop offset=".45" stop-color="#592718" stop-opacity=".7"/>
        <stop offset=".78" stop-color="#6c2116" stop-opacity=".46"/>
        <stop offset="1" stop-color="#722b19" stop-opacity="0"/>
      </radialGradient>
      <linearGradient :id="id+'-peel'" x1="27%" y1="7%" x2="65%" y2="94%">
        <stop stop-color="#49231a"/>
        <stop offset=".18" stop-color="#73452f"/>
        <stop offset=".47" stop-color="#c28e54"/>
        <stop offset=".73" stop-color="#d5aa70"/>
        <stop offset="1" stop-color="#a36b3c"/>
      </linearGradient>
      <filter :id="id+'-skin'" x="198" y="124" width="63" height="60" filterUnits="userSpaceOnUse">
        <feTurbulence type="fractalNoise" baseFrequency=".13 .24" numOctaves="3" seed="27" result="grain"/>
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="4.6" xChannelSelector="R" yChannelSelector="G" result="edge"/>
        <feColorMatrix in="grain" values="0 .58 0 0 .35  0 .58 0 0 .33  0 .58 0 0 .30  0 0 0 .62 0" result="warm-grain"/>
        <feComposite in="warm-grain" in2="edge" operator="in" result="grained-edge"/>
        <feBlend in="edge" in2="grained-edge" mode="multiply"/>
      </filter>
    </defs>
    <rect width="320" height="320" :fill="background"/>
    <image :href="normalApple" width="320" height="320"/>
    <g v-if="surface === 'glare'" :clip-path="'url(#'+id+'-roi)'">
      <ellipse cx="227" cy="152" rx="34" ry="19" transform="rotate(-19 227 152)" :fill="'url(#'+id+'-reflection)'"/>
    </g>
    <g v-if="surface === 'damage'" :clip-path="'url(#'+id+'-roi)'">
      <ellipse cx="226" cy="153" rx="34" ry="26" transform="rotate(-15 226 153)" :fill="'url(#'+id+'-bruise)'"/>
      <g :filter="'url(#'+id+'-skin)'">
        <path d="M207 154C206 149 210 144 218 142C223 141 223 136 232 137C241 137 246 142 247 148Q254 151 249 158L246 162Q240 164 236 170L227 173 224 170 218 170 217 165Q210 162 207 154Z"
          :fill="'url(#'+id+'-peel)'"/>
        <path d="M207 154Q209 144 219 142L224 140Q230 135 238 139L241 141Q231 139 227 145L221 147Q213 148 211 156Z"
          fill="#4b2318" opacity=".52"/>
        <path d="M218 166Q225 170 227 170Q237 167 242 162L247 159 243 165 237 168 236 171 226 173 223 170 218 170Z"
          fill="#e9c28a" opacity=".55"/>
        <path d="M216 154q4 -4 6 -3m6 8q4 -5 8 -5m-13 8q1 -2 3 -3m-1 6q1 -1 3 -2m6 1 3 -2m-1 -12 2 -1"
          fill="none" stroke="#825331" stroke-opacity=".42" stroke-width=".8" stroke-linecap="round"/>
      </g>
    </g>
    <g v-if="marked && !closeup" fill="none">
      <rect :x="x" :y="y" :width="w" :height="h" rx="2" stroke="#123952" stroke-width="4"/>
      <rect :x="x" :y="y" :width="w" :height="h" rx="2" stroke="#f0f9f9" stroke-width="2" stroke-dasharray="8 4"/>
    </g>
  </svg>
</template>
