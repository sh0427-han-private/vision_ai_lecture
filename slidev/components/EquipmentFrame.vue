<script setup>
defineProps({ frame: { type: Object, required: true }, label: String })
</script>

<template>
  <svg viewBox="0 0 160 84" role="img" :aria-label="label || (frame.drop ? '노즐 아래에 작은 액적이 보이는 합성 장면' : '노즐 아래로 검사 대상이 지나가는 합성 장면')">
    <rect width="160" height="84" fill="#253640"/>
    <path d="M0 57 20 32h120l20 25v27H0z" fill="#324b55"/>
    <path d="M0 58h160v26H0z" fill="#13252f"/>
    <path d="M22 2v54m115-54v54M0 35h28m104 0h28" fill="none" stroke="#7895a0" stroke-width="1" opacity=".55"/>
    <path d="M3 76h154v4H3z" fill="#49636c"/>
    <path d="M0 64h160v4H0z" fill="#4b6e77"/>
    <path d="M16 68h19m8 0h20m34 0h20m8 0h19" stroke="#88a1a4" opacity=".8"/>
    <g :transform="'translate('+frame.waferX+' 68)'">
      <ellipse rx="24" ry="9" fill="#263b44" opacity=".7"/>
      <ellipse cy="-1" rx="21" ry="7" fill="#66969f"/>
      <ellipse cy="-3" rx="21" ry="6.5" fill="#96b6bc" stroke="#b9d2d5" stroke-width=".8"/>
      <path d="M-17 -3h34m-27-4v8m5-9v10m5-11v11m5-10v10m5-9v8m-22-5h24" fill="none" stroke="#e3eded" stroke-width=".65" opacity=".7"/>
      <path d="M-14-4c8-3 18-3 28 0" fill="none" stroke="#e5eff0" opacity=".8"/>
    </g>
    <path d="M53 0h54v12H53z" fill="#738d9b"/>
    <path d="M53 3h54v3H53z" fill="#c2d2d8"/>
    <path d="M69 11h22v12H69z" fill="#a1b6bf"/>
    <path d="M69 20h22v4H69z" fill="#637f8e"/>
    <path d="M73 24h14v8l-4 5h-6l-4-5z" fill="#c5d5d9"/>
    <path d="M77 37h6v2.5h-6z" fill="#8296a3"/>
    <path d="M75 25v7m6-20v8" stroke="#eef4f6" stroke-linecap="round" opacity=".8"/>
    <g v-if="frame.drop" :transform="'translate(80 '+frame.drop.y+')'" data-visible-drop>
      <circle r="9.5" fill="#ffce69" fill-opacity=".13" stroke="#f2ca6e" stroke-width=".8" stroke-dasharray="2 1"/>
      <path d="M0-6C1.5-2 4 0 4 2.5a4 4 0 0 1-8 0C-4 0-1.5-2 0-6z" fill="#9ed9de" stroke="#e8fcfd" stroke-width=".65"/>
      <path d="M-2.3 2q0 1.5 1 2" fill="none" stroke="white" stroke-linecap="round" stroke-width=".7"/>
    </g>
  </svg>
</template>
