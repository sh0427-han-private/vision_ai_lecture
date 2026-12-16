<script setup>
defineProps({blue:Boolean})
</script>

<template>
  <svg class="desk-scene" viewBox="0 0 376 215" role="img"
    :aria-label="blue ? '같은 책상 배치에서 컵만 파란색인 그림' : '책상 중앙의 흰 컵과 오른쪽의 은색 숟가락 그림'"
    :data-cup-color="blue ? 'blue' : 'cream'">
    <rect x="1" y="1" width="374" height="213" rx="12" fill="#f2e3ca" stroke="#abb7b0"/>
    <path d="M11 52Q99 40 363 57M8 118c145 10 266-15 355-9M12 179c139-8 251 11 350-1" fill="none" stroke="#d8bf9e" stroke-width="1.5" opacity=".68"/>
    <path d="M19 42V21H40m295 0h21v21M19 172v22h21m295 0h21v-22" fill="none" stroke="#9eaa9e" stroke-width="2"/>
    <ellipse cx="161" cy="157" rx="78" ry="22" fill="#766048" opacity=".16"/>
    <g data-cup>
      <path d="M202 79q25-8 34 4 12 15-1 36-7 9-25 10l-6-13q14 0 19-6 7-9 4-17-3-7-17-3Z" :fill="blue ? '#377ec1' : '#eae8df'"
        :stroke="blue ? '#245e9c' : '#8e9289'" stroke-width="3"/>
      <path d="M95 65q3 55 27 89c15 18 70 18 85 0q17-30 18-89Z" :fill="blue ? '#5198dc' : '#faf6e8'"
        :stroke="blue ? '#2a669f' : '#a29884'" stroke-width="3"/>
      <path d="M105 86q9 46 30 62" fill="none" :stroke="blue ? '#8cc5f7' : '#fffefa'" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="160" cy="65" rx="65" ry="28" :fill="blue ? '#7bbaf3' : '#fffdf3'" :stroke="blue ? '#2a669f' : '#9e9685'" stroke-width="3"/>
      <ellipse cx="160" cy="67" rx="53" ry="20" :fill="blue ? '#356da1' : '#cfc8b5'" />
      <path d="M115 72c16 18 70 20 92 0" :stroke="blue ? '#a4cef0' : '#fffdf8'" stroke-width="2.5" fill="none"/>
    </g>
    <g data-spoon transform="rotate(19 264 141)">
      <ellipse cx="270" cy="158" rx="13" ry="56" fill="#766048" opacity=".14"/>
      <path d="M258 173c-2 18 18 18 16 0l-3-43q0-7 9-16c17-17 11-36-5-42-19-8-35 8-30 24 2 9 14 20 16 33Z"
        fill="#c1cbd0" stroke="#677f8b" stroke-width="2.5"/>
      <path d="M257 86q15-10 24 4 3 10-8 20m-6 29 2 32" fill="none" stroke="#eef1ed" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>
</template>

<style scoped>
.desk-scene { display:block; width:100%; height:auto; }
</style>
