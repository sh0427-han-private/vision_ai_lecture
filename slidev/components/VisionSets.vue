<script setup>
import { useId } from 'vue'
const id = useId()
</script>

<template>
  <figure class="vision-sets">
    <svg viewBox="0 0 872 330" role="img" :aria-labelledby="id+'-title'" :aria-describedby="id+'-desc'">
      <title :id="id+'-title'">AI·ML·DL의 포함 관계와 컴퓨터 비전의 겹침</title>
      <desc :id="id+'-desc'">AI 타원 안에 머신러닝 타원, 그 안에 딥러닝 타원이 있습니다. 컴퓨터 비전 타원은 AI 영역을 가로지릅니다. 짙은 초록은 AI를 써서 영상 문제를 푸는 영역입니다. AI 바깥의 빗금 영역에서는 예를 들어 고정 카메라로 찍은 밝은 바닥 위 어두운 부품을 밝기 기준으로 분리하고, 붙어 있는 픽셀을 묶어 부품 3개를 셀 수 있습니다. 넓이는 실제 비율이 아닙니다.</desc>
      <defs>
        <clipPath :id="id+'-ai-clip'">
          <ellipse cx="294" cy="165" rx="275" ry="146"/>
        </clipPath>
        <clipPath :id="id+'-cv-clip'">
          <ellipse cx="588" cy="165" rx="252" ry="150"/>
        </clipPath>
        <pattern :id="id+'-hatch'" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#eff7f2"/>
          <path d="M-2 2L2-2M0 10L10 0M8 12L12 8" fill="none" stroke="#a4c7b7" stroke-width="1"/>
        </pattern>
      </defs>

      <g class="tech-fill" data-set="ai-ml-dl">
        <ellipse data-set="ai" cx="294" cy="165" rx="275" ry="146" fill="#ecf3fc"/>
        <ellipse data-set="ml" cx="284" cy="180" rx="190" ry="110" fill="#d8e7f8"/>
        <ellipse data-set="dl" cx="268" cy="202" rx="131" ry="66" fill="#bbd1ee"/>
      </g>
      <ellipse data-set="cv" cx="588" cy="165" rx="252" ry="150" :fill="'url(#'+id+'-hatch)'"/>
      <ellipse data-set="vision-ai" cx="588" cy="165" rx="252" ry="150"
        :clip-path="'url(#'+id+'-ai-clip)'" fill="#1c6a58"/>
      <g class="tech-outline">
        <ellipse cx="294" cy="165" rx="275" ry="146"/>
        <ellipse cx="284" cy="180" rx="190" ry="110"/>
        <ellipse cx="268" cy="202" rx="131" ry="66"/>
      </g>
      <g class="intersection-lines" :clip-path="'url(#'+id+'-cv-clip)'">
        <ellipse cx="284" cy="180" rx="190" ry="110"/>
        <ellipse cx="268" cy="202" rx="131" ry="66"/>
      </g>
      <ellipse cx="588" cy="165" rx="252" ry="150" fill="none" stroke="#155d4d" stroke-width="2.5"/>

      <g class="set-labels">
        <text x="128" y="76">AI <tspan class="long">인공지능</tspan></text>
        <text x="127" y="132">ML <tspan class="long">머신러닝</tspan></text>
        <text x="183" y="205">DL <tspan class="long">딥러닝</tspan></text>
      </g>
      <g class="vision-label">
        <rect x="378" y="128" width="163" height="67" rx="9" fill="#105244" stroke="#9ccbbb" stroke-width="1.2"/>
        <text x="459.5" y="156">Vision AI</text>
        <text class="long" x="459.5" y="180">AI로 푸는 영상 문제</text>
      </g>
      <g class="cv-label">
        <text x="684" y="70">컴퓨터 비전</text>
        <text class="long" x="684" y="94" lang="en">Computer Vision</text>
        <text class="example-heading" x="687" y="128">AI 없이 푸는 예</text>
      </g>
      <g aria-hidden="true" class="count-example" data-scene="threshold-count">
        <rect x="587" y="141" width="91" height="59" rx="6" fill="#e9e1d1" stroke="#779285"/>
        <path d="M592 151v-5h5m70 0h5v5m-80 39v5h5m70 0h5v-5" stroke="#8a988e" stroke-width="1.4" fill="none"/>
        <path d="M602 157q3-3 14-1l-1 11q-9 4-14 0Z" fill="#626b67"/>
        <circle cx="650" cy="165" r="8" fill="#68655d"/><circle cx="650" cy="165" r="3" fill="#e9e1d1"/>
        <path d="M620 177h10l6 5-6 8h-17v-8Z" fill="#6e756d"/>
        <path d="M685 171h12m-4-4 4 4-4 4" stroke="#345e56" stroke-width="2" fill="none" stroke-linecap="round"/>
        <rect x="704" y="141" width="91" height="59" rx="6" fill="white" stroke="#779285"/>
        <g transform="translate(117 0)" fill="#172c36">
          <path d="M602 157q3-3 14-1l-1 11q-9 4-14 0Z"/>
          <circle cx="650" cy="165" r="8"/><circle cx="650" cy="165" r="3" fill="#fff"/>
          <path d="M620 177h10l6 5-6 8h-17v-8Z"/>
        </g>
        <text x="632.5" y="220" class="long">카메라 사진</text>
        <text x="749.5" y="220" class="long">밝기로 분리</text>
        <text x="690" y="249" class="example-result">떨어진 부품 3개</text>
      </g>
    </svg>
  </figure>
</template>

<style scoped>
.vision-sets svg { display:block; width:100%; height:330px }
.tech-outline { fill:none; stroke:#426687; stroke-width:1.8; }
.tech-outline ellipse:not(:first-child) { stroke:#577895; }
.intersection-lines { fill:none; stroke:#93c0b5; stroke-width:1.55; }
.vision-sets text { font-family:var(--lecture-font); font-weight:790; font-size:28px; fill:var(--lecture-ink); }
.vision-sets .long { font-size:16px; font-weight:650; }
.vision-label text, .cv-label text, .count-example text { text-anchor:middle; }
.vision-label text { fill:white; }
.cv-label text, .count-example text { fill:#164e42; }
.cv-label .example-heading { font-size:17px; font-weight:760; }
.count-example .example-result { font-size:19px; font-weight:760; }
</style>
