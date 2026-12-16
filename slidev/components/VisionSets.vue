<script setup>
import { useId } from 'vue'
const id = useId()
const visionShape = 'M259 279C223 235 281 169 357 131C482 66 657 28 765 56C847 77 861 119 811 173C741 248 633 247 542 287C443 326 308 333 259 279Z'
</script>

<template>
  <figure class="vision-sets">
    <svg viewBox="0 0 860 324" role="img" aria-label="AI 안에 머신러닝, 머신러닝 안에 딥러닝이 있습니다. 컴퓨터 비전은 문제 영역이라 기술의 분류와 겹칩니다. 그중 AI를 쓰는 영역만 짙은 초록, AI 없이 전통 영상 처리로 푸는 영역은 빗금입니다. 넓이는 비율을 의미하지 않습니다.">
      <defs>
        <clipPath :id="id+'-ai'"><rect x="20" y="13" width="580" height="272" rx="19"/></clipPath>
        <pattern :id="id+'-hatch'" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#f0f7f2"/>
          <path d="M-2 2L2-2M0 12L12 0M10 14L14 10" fill="none" stroke="#91b8a6" stroke-width="1"/>
        </pattern>
      </defs>
      <path :d="visionShape" :fill="'url(#'+id+'-hatch)'"/>
      <g data-set="ai-ml-dl">
        <rect x="20" y="13" width="580" height="272" rx="19" fill="#edf4fc"/>
        <rect x="62" y="74" width="478" height="192" rx="15" fill="#d8e7f8"/>
        <rect x="107" y="133" width="358" height="117" rx="13" fill="#bacfe9"/>
      </g>
      <path data-set="vision-ai" :d="visionShape" :clip-path="'url(#'+id+'-ai)'" fill="#1e6c5a"/>
      <g class="tech-outline">
        <rect x="20" y="13" width="580" height="272" rx="19"/>
        <rect x="62" y="74" width="478" height="192" rx="15"/>
        <rect x="107" y="133" width="358" height="117" rx="13"/>
      </g>
      <path data-set="cv" :d="visionShape" fill="none" stroke="#1b6353" stroke-width="2.6"/>
      <g class="set-labels">
        <text x="43" y="51">AI <tspan class="long">인공지능</tspan></text>
        <text x="83" y="111">ML <tspan class="long">머신러닝</tspan></text>
        <text x="127" y="172">DL <tspan class="long">딥러닝</tspan></text>
      </g>
      <g class="ai-vision-label">
        <rect x="364" y="164" width="194" height="73" rx="8" fill="#125544" stroke="#8cc4b3"/>
        <text x="461" y="194">Vision AI</text>
        <text class="long" x="461" y="218">AI로 푸는 영상 문제</text>
      </g>
      <g class="cv-label">
        <text x="711" y="96">컴퓨터 비전</text>
        <text class="long" x="711" y="122">사진·영상의 문제 영역</text>
        <rect x="618" y="147" width="185" height="43" rx="7" fill="#fff" stroke="#80a99a"/>
        <text class="long" x="710.5" y="175">전통 영상 처리 · AI 없이</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.vision-sets svg { display:block; width:100%; height:322px }
.tech-outline { fill:none; stroke:#496888; stroke-width:1.65 }
.tech-outline rect:not(:first-child) { stroke:#5b7897; stroke-opacity:.8 }
.vision-sets text { font-family:var(--lecture-font); font-weight:790; font-size:28px; fill:var(--lecture-ink) }
.vision-sets .long { font-size:16px; font-weight:650 }
.ai-vision-label text, .cv-label text { text-anchor:middle }
.ai-vision-label text { fill:white }
.cv-label text { font-size:24px; fill:#154e43 }
.cv-label .long { font-size:15px }
</style>
