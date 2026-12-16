<script setup>
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'

const { $clicks } = useSlideContext()
const { next, prev, isPrintMode } = useNav()
const marked = computed(() => $clicks.value > 0)
const workflow = computed(() => isPrintMode.value || $clicks.value > 1)
</script>

<template>
  <InspectionSteps v-if="workflow" />
  <section v-else class="lecture-interaction inspection-intro">
    <figure>
      <AppleView :mode="marked ? 'mark' : 'photo'" />
      <figcaption aria-live="polite">
        {{ marked ? '사람이 그린 원입니다. AI가 찾은 결과는 아닙니다.' : '사진에서 먼저 살펴볼 곳을 골라 보세요.' }}
      </figcaption>
    </figure>
    <div class="inspection-prompt">
      <h2>{{ marked ? '사진이 계속 들어온다면요?' : '어디를 보고 판단하셨나요?' }}</h2>
      <p>{{ marked ? '컴퓨터가 의심 위치를 좁혀 주면 사람이 확인할 곳을 먼저 볼 수 있습니다.' : '사진 속 물체의 이름을 아는 것만으로는 출하 여부를 정할 수 없습니다.' }}</p>
      <button type="button" @click.stop="next()" @keydown.space.stop
        @keydown.right.stop.prevent="next()" @keydown.left.stop.prevent="prev()"
        @keydown.esc.stop.prevent="$event.target.blur()">
        {{ marked ? '검사 흐름 보기' : '사람이 확인한 곳 보기' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.inspection-intro { display:grid; grid-template-columns: 435px 1fr; gap:34px; align-items:center; }
.inspection-intro .apple-view { height:290px; border-radius:6px; }
.inspection-intro figcaption { margin-top:7px; text-align:center; font-size:15px; }
.inspection-prompt { padding:18px; border:1px solid var(--lecture-line); border-radius:8px; background:var(--lecture-surface); }
.inspection-prompt h2 { font-size:24px; }
.inspection-prompt p { margin:8px 0 15px !important; color:var(--lecture-muted); font-size:18px; }
.inspection-prompt button { min-height:40px; padding:7px 14px; border:1px solid transparent; border-radius:5px; color:white; background:var(--lecture-accent); font-size:16px; font-weight:720; }
.inspection-prompt button:hover { background:#164e42; }
</style>
