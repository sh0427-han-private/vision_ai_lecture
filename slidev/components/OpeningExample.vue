<script setup>
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { everyday } from '../lesson/everyday.js'

const { $clicks } = useSlideContext()
const { next, prev, isPrintMode } = useNav()
const marked = computed(() => isPrintMode.value || $clicks.value > 0)
</script>

<template>
  <section class="lecture-interaction opening-case">
    <figure>
      <AppleView :mode="marked ? 'mark' : 'photo'" />
      <figcaption aria-live="polite">
        {{ marked ? '사람이 그린 원입니다. AI가 찾은 결과는 아닙니다.' : '어디를 먼저 살펴보시겠어요?' }}
      </figcaption>
    </figure>
    <div class="opening-aside">
      <div class="control-row">
        <button type="button" :aria-pressed="marked" @click.stop="marked ? prev() : next()"
          @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()">
          {{ marked ? '표시 가리기' : '사람이 확인한 곳 보기' }}
        </button>
      </div>
      <div v-if="marked" class="familiar">
        <h2>생활 속 사진에도 질문을 던져 볼까요?</h2>
        <div v-for="item in everyday" :key="item.where" class="familiar-example">
          <EverydayScene :scene="item.scene" />
          <div><span>{{ item.where }}</span><p>{{ item.question }}</p></div>
        </div>
      </div>
      <div v-else class="prompt">
        <h2>서로 같은 곳을 보셨나요?</h2>
        <p>출하를 보류한다면, 사진에서 그 근거를 짚어 보세요.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.opening-case { display:grid; grid-template-columns: 456px 1fr; gap:36px; align-items:center }
.opening-case .apple-view { height:304px; border-radius:5px }
.opening-case figcaption { text-align:center; font-size:14px }
.opening-aside { display:flex; flex-direction:column-reverse; gap:18px }
.opening-aside h2 { font-size:21px }
.opening-aside button { padding:8px 18px; font-size:15px; background:var(--lecture-accent); color:white }
.opening-aside button[aria-pressed="true"] { background:white; color:var(--lecture-accent) }
.prompt p { margin-top:10px !important; max-width:294px; font-size:18px; color:var(--lecture-muted) }
.familiar-example { display:grid; grid-template-columns:115px 1fr; gap:11px; align-items:center; margin-top:10px }
.familiar span { display:block; color:var(--lecture-accent); font-size:14px; font-weight:650 }
.familiar p { font-size:17px; font-weight:600 }
</style>
