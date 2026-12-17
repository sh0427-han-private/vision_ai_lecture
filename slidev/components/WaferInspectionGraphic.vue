<script setup>
import { useId } from 'vue'
const { crop = false, defect = false, lowLight = false, small = false, cover = false, frame = 'A' } = defineProps({
  crop: Boolean, defect: Boolean, lowLight: Boolean, small: Boolean, cover: Boolean, frame: String,
})
const clip = useId()
const pattern = useId()
</script>

<template>
  <svg v-if="crop" class="wafer-inspection" :viewBox="small ? '66 29 124 112' : '0 0 240 180'"
     :preserveAspectRatio="cover ? 'xMidYMid slice' : 'xMidYMid meet'"
    role="img" :aria-label="defect ? '설명용 웨이퍼 검사 영역 · 불규칙한 가는 선' : '설명용 정상 웨이퍼 검사 영역'"
    data-wafer-illustration="region">
    <defs>
      <pattern :id="pattern" width="46" height="38" patternUnits="userSpaceOnUse">
        <rect width="46" height="38" fill="#627989"/>
        <rect x="2" y="2" width="42" height="34" rx="1" fill="#536c80" stroke="#9eb4be" stroke-width="1.3"/>
        <path d="M8 10h19v8h12M6 25h12v6h16M10 18h9v-4h17M31 5v7M28 23v8h12" fill="none" stroke="#899faa" stroke-width="1.2"/>
        <rect x="25" y="17" width="11" height="10" fill="#476074" stroke="#91a9b6"/>
        <circle cx="11" cy="10" r="1.7" fill="#bfd0d4"/><circle cx="38" cy="29" r="1.5" fill="#a9bec9"/>
      </pattern>
    </defs>
    <rect width="240" height="180" :fill="`url(#${pattern})`"/>
    <path v-if="defect" d="M102 102l9 -7 8 3 7 -9 12 -7" stroke="#273d4f" stroke-width="7" opacity=".7" stroke-linecap="round" fill="none"/>
    <path v-if="defect" d="M102 102l9 -7 8 3 7 -9 12 -7" stroke="#d3e2e9" stroke-width="2.1" stroke-linecap="round" fill="none"/>
    <rect v-if="lowLight" width="240" height="180" fill="#21374c" opacity=".41"/>
  </svg>
  <svg v-else class="wafer-inspection" viewBox="0 0 160 100" role="img" aria-label="가상의 웨이퍼와 작은 검사 영역 하나" data-wafer-illustration="map">
    <defs>
      <clipPath :id="clip"><circle cx="80" cy="50" r="44"/></clipPath>
      <pattern :id="pattern" width="13" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-9 80 50)">
        <rect width="13" height="11" :fill="frame==='B' || frame==='D' ? '#80949a' : '#748d9d'"/>
        <path d="M.6 .6h11.8v9.8H.6z" fill="none" stroke="#c9dce2" stroke-width=".75"/>
        <path d="M3 3h6M3 6h5" stroke="#637985" stroke-width=".6"/>
      </pattern>
    </defs>
    <rect x="0" y="0" width="160" height="100" rx="5" fill="#e8f0f6"/>
    <circle cx="80" cy="50" r="44" :fill="`url(#${pattern})`" stroke="#485f75" stroke-width="1.7"/>
    <g :clip-path="`url(#${clip})`">
      <rect x="77" y="39" width="15" height="14" fill="#fff0ba" fill-opacity=".35" stroke="#ffeca7" stroke-width="2.3"/>
      <path v-if="defect" d="M80 48l3 -3 3 .5 3 -4" stroke="#23394c" stroke-width="1" fill="none"/>
    </g>
    <path d="M77 94h6l-3 -3z" fill="#e8f0f6" aria-hidden="true"/>
    <rect v-if="lowLight" width="160" height="100" rx="5" fill="#21374c" opacity=".41"/>
  </svg>
</template>

<style scoped>
.wafer-inspection { width:100%; display:block; border-radius:4px; overflow:hidden; }
</style>
