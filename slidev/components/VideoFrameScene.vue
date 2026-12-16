<script setup>
const props = defineProps({ frame: { type: Object, required: true } })
</script>

<template>
  <svg class="video-frame-scene" viewBox="0 0 192 112" role="img"
    :aria-label="'고정 카메라 화면. 주황색 공이 ' + props.frame.position + '에 있습니다.'">
    <!-- Identical walls, floor and reference lines in all four views. -->
    <g data-fixed-camera>
      <rect width="192" height="112" fill="#e6e9e7"/>
      <path d="M0 0h100l-9 49H0Z" fill="#f0f2ed"/>
      <path d="M20 0v49m96-49v49m40-49v49" stroke="#cbd5d5" stroke-width="1"/>
      <path d="M0 40h192v6H0Z" fill="#8dabb1"/>
      <path d="M0 47h192v5H0Z" fill="#d5dddd"/>
      <path d="M0 52h192v60H0Z" fill="#c3d0d1"/>
      <path d="M0 56h192M0 70h192M0 102h192" fill="none" stroke="#a7babc" stroke-width="1"/>
      <path d="M48 52L30 112M145 52l19 60" fill="none" stroke="#a7babc" stroke-width="1"/>
      <path d="M0 96h192" fill="none" stroke="#eef2ee" stroke-width="2" stroke-dasharray="12 8"/>
    </g>
    <g :transform="'translate(' + props.frame.x + ' 71)'" :data-ball-x="props.frame.x">
      <ellipse cy="15" rx="16" ry="3.5" fill="#60787d" opacity=".29"/>
      <circle r="15" fill="#dc773b" stroke="#683d2c" stroke-width="1.05"/>
      <path d="M-13 5Q-1 17 12 8A15 15 0 0 1-13 5Z" fill="#ad532c" opacity=".7"/>
      <g :transform="'rotate(' + props.frame.rotation + ')'" fill="none" stroke="#844628" stroke-width="1.15">
        <path d="M-14.7 -2Q0 4 14.7 -2M-5.5 -13.9Q3 -3 4 14.3"/>
      </g>
      <ellipse cx="-5" cy="-6.5" rx="6" ry="3.2" transform="rotate(-32 -5 -6.5)" fill="#ffcd82" opacity=".45"/>
    </g>
  </svg>
</template>

<style scoped>
.video-frame-scene { display: block; width: 100%; border-radius: 6px; background: #e6e9e7; }
</style>
