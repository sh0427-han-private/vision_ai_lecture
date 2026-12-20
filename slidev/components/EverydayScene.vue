<script setup>
import { useId } from 'vue'

const props = defineProps({ scene: {type: String, required: true}, hideAnswer: Boolean })
const id = useId()
const cutout = 'M69 31Q68 21 74 17Q81 11 91 16Q99 21 96 33L94 38Q90 43 93 48L102 51Q114 58 114 75H49Q49 58 60 53L73 48Q78 44 73 39Z'
const labels = {
  album: '귀가 접힌 강아지, 산, 귀가 뾰족한 고양이 중 강아지 사진만 선택했습니다.',
  floor: '로봇청소기 카메라에 찍힌 바닥. 신발 위치에만 점선 상자를 표시했습니다.',
  meeting: '화상 회의에서 배경은 흐리게 하고, 사람의 실루엣만 선명하게 남겼습니다.',
}
</script>

<template>
  <svg class="everyday-scene" viewBox="0 0 160 88" role="img" :aria-label="props.hideAnswer ? '왼쪽은 귀가 접힌 동물, 가운데는 산, 오른쪽은 귀가 뾰족한 동물' : labels[scene]" :data-scene="scene">
    <defs>
      <pattern :id="id+'-wall'" width="9" height="9" patternUnits="userSpaceOnUse">
        <path d="M0 9L9 0" stroke="#8199ac" stroke-width="1" opacity=".35"/>
      </pattern>
      <linearGradient :id="id+'-floor'" x2="0" y2="1">
        <stop stop-color="#fff6e2"/><stop offset="1" stop-color="#dbc09f"/>
      </linearGradient>
      <linearGradient :id="id+'-sky'" x2="0" y2="1">
        <stop stop-color="#97c4e4"/><stop offset="1" stop-color="#e9eff5"/>
      </linearGradient>
    </defs>

    <g v-if="scene === 'album'">
      <rect width="160" height="88" rx="6" fill="#eef3fb"/>
      <rect x="6" y="6" width="148" height="13" rx="4" fill="#dde7f4"/>
      <circle cx="13" cy="12.5" r="2.3" fill="#7d96b0"/><circle cx="21" cy="12.5" r="2.3" fill="#9ab1ca"/>
      <path d="M122 10h21m-21 5h16" stroke="#849eb9" stroke-width="1.3" stroke-linecap="round"/>
      <g data-output="selection">
        <rect x="6" y="25" width="46" height="54" rx="4" fill="#d9edd5" :stroke="hideAnswer ? 'none' : '#085e4e'" stroke-width="2.6"/>
        <path d="M8 58q14-9 42 1v18H8Z" fill="#9bc27e"/>
        <path d="M19 63q0-11 7-15l10 2q9 4 9 13v12H18Z" fill="#96623b"/>
        <path d="M23 37q5-6 12-2l4 10-2 10-11 4-7-9Z" fill="#bd8554"/>
        <path d="M22 38q-8-2-8 9l2 7 7-7Zm12-3q9-1 8 9l-2 7-6-7Z" fill="#65442f"/>
        <ellipse cx="28" cy="51" rx="8" ry="6" fill="#f2d4b1"/>
        <path d="M25 49h6l-3 3Z" fill="#392d2a"/>
        <circle cx="25" cy="43" r="1.35" fill="#392d2a"/><circle cx="32" cy="42.5" r="1.35" fill="#392d2a"/>
        <g v-if="!hideAnswer" data-album-answer>
          <circle cx="47" cy="72" r="8" fill="#08604f" stroke="white"/>
          <path d="M43.5 72l2.5 2.5 4.5-5" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
        </g>
      </g>
      <rect x="58" y="25" width="45" height="54" rx="4" fill="#d0e3f2"/>
      <circle cx="90" cy="39" r="6" fill="#f6e3b6"/>
      <path d="M58 63l15-24 10 14 8-7 12 15v18H58Z" fill="#688d9f"/>
      <path d="M63 55l10-16 7 10-6-2-5 6Z" fill="#f3f9ff"/>
      <path d="M58 70q22-9 45-2v11H58Z" fill="#799d93"/>
      <rect x="109" y="25" width="45" height="54" rx="4" fill="#f2d7b9"/>
      <g data-album-cat>
        <path d="M110 68Q124 58 153 63V78H110Z" fill="#d4af91"/>
        <path d="M119 77Q118 61 127 55H137Q145 62 145 77Z" fill="#8b6e63"/>
        <path d="M117 47L117 30L127 38Q132 36 137 38L147 30L146 48Q147 61 132 62Q116 61 117 47Z" fill="#715953"/>
        <path d="M119 40V34L124 39M140 39L145 34V41" fill="#f2bfad"/>
        <path d="M126 59Q118 54 125 50L132 52L139 50Q146 55 136 60L133 72Z" fill="#fff1d9"/>
        <g fill="#cfde98"><ellipse cx="125" cy="46" rx="3" ry="2.5"/><ellipse cx="139" cy="46" rx="3" ry="2.5"/></g>
        <path d="M125 44V48M139 44V48M131 54L114 52M131 55L115 57M133 54L150 52M133 55L149 57" stroke="#362e2b" stroke-width=".8"/>
        <path d="M129 51H135L132 54Z" fill="#b46e62"/>
      </g>
    </g>

    <g v-else-if="scene === 'floor'">
      <rect width="160" height="88" rx="6" :fill="'url(#'+id+'-floor)'"/>
      <path d="M0 0H160V24L92 23l-30 4H0Z" fill="#b9c7d3"/>
      <path d="M0 26H54l40-5h66M0 39h66l46-9h48M0 55h70l62-14h28M0 77h54l88-23h18" stroke="#a28e7a" stroke-width="1.1" fill="none" opacity=".68"/>
      <path d="M9 36h51l-12 24H2Z" fill="#879ca3" stroke="#657d86"/>
      <path d="M11 41h43m-47 5h44M5 52h44" stroke="#cad5cf" opacity=".7"/>
      <path d="M68 59q-3-6 9-10l11-6 5-10q3-6 9-3l7 8 11 4q9 5 8 11-6 9-51 10Z" fill="#3b506b" stroke="#21384e" stroke-width="1.3"/>
      <path d="M68 59q7 3 16 2 30-1 43-7l-1 5q-9 7-48 8-8-1-10-4Z" fill="#f0f3ef" stroke="#495971"/>
      <path d="M89 45l14 2m-11-6l15 2m-13-6l12 2" stroke="#d5e5ec" stroke-width="1.4"/>
      <rect data-output="box" x="63" y="26" width="70" height="44" rx="2" fill="none" stroke="#005b50" stroke-width="2.3" stroke-dasharray="5 2"/>
      <path d="M5 23v-7h10m130 0h10v7M5 71v7h10m130 0h10v-7" stroke="#344a67" stroke-width="1.5" fill="none"/>
    </g>

    <g v-else>
      <rect width="160" height="88" rx="6" fill="#21364e"/>
      <rect x="6" y="7" width="148" height="68" rx="3" :fill="'url(#'+id+'-sky)'"/>
      <rect x="6" y="7" width="148" height="68" rx="3" :fill="'url(#'+id+'-wall)'"/>
      <path d="M21 17h31v33H21Zm98 9h27v32h-27Z" fill="#d5e1ea" stroke="#9dafbc" opacity=".8"/>
      <path d="M36 17v33M21 34h31m106 32H121" stroke="#a7b9c8" opacity=".72"/>
      <path data-output="mask" :d="cutout" fill="#b3e2d5" stroke="#076554" stroke-width="3"/>
      <path d="M51 75q0-15 12-19l13-7 8 9 8-9 13 7q8 7 9 19Z" fill="#227866"/>
      <path d="M77 43v9l7 6 8-7-2-11Z" fill="#bb845f"/>
      <path d="M72 28q0-11 12-11 12 1 11 13-1 14-10 17-9-2-13-19Z" fill="#d8ad89"/>
      <path d="M71 32q-8-18 11-17 12-3 15 9l-3 9-4-11-14 3Z" fill="#324d56"/>
      <path d="m79 34 2 0m7 0 2 0m-10 6q4 3 8 0" stroke="#59483e" stroke-width="1.1" fill="none"/>
      <path :d="cutout" fill="none" stroke="#d4fff0" stroke-width="1.4"/>
      <circle cx="69" cy="81" r="3" fill="#9dd2c9"/><circle cx="80" cy="81" r="3" fill="#cf6d58"/><circle cx="91" cy="81" r="3" fill="#a9bfd5"/>
    </g>
  </svg>
</template>

<style scoped>
.everyday-scene { display:block; width:100%; height:auto; }
</style>
