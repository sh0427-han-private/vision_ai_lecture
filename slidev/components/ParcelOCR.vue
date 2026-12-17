<script setup>
import { useLectureChoice } from '../lesson/useLectureStep.js'
import { computed } from 'vue'
import { parcelOutput, parcelText } from '../lesson/video-ocr.js'

const mode = useLectureChoice(['box', 'read'], 3)
const output = computed(() => parcelOutput(mode.value))
</script>

<template>
  <div class="parcel-ocr" :data-ocr-output="mode">
    <figure class="parcel-photo">
      <svg viewBox="0 0 330 200" role="img" aria-label="택배 상자의 운송장. 읽을 문자열은 A, 숫자 0, 붙임표 17입니다.">
        <rect x="2" y="2" width="326" height="196" rx="7" fill="#e8eef4"/>
        <path d="M20 49L65 16H281L311 49V178H20Z" fill="#deb98b" stroke="#997744" stroke-width="2"/>
        <path d="M20 49L65 16H281L311 49Z" fill="#edd6b2" stroke="#997744" stroke-width="2"/>
        <path d="M158 16h30l13 33v129h-36V49Z" fill="#bd9966" opacity=".42"/>
        <rect x="72" y="57" width="186" height="104" rx="5" fill="#fcfdfb" stroke="#9ca8a8" />
        <text class="parcel-label" x="102" y="76">운송장</text>
        <path d="M102 141h49m7 0h4m4 0h6m7 0h16m5 0h29m-127 9h45m10 0h38m8 0h26" fill="none" stroke="#b2bdbf" stroke-width="3"/>
        <text class="parcel-code" x="106" y="117">{{ parcelText }}</text>
        <rect v-if="mode === 'box'" class="ocr-box" v-bind="output.box" rx="4"/>
      </svg>
      <figcaption>운송장의 모든 글이 아니라 표시한 번호만 읽습니다.</figcaption>
    </figure>
    <div class="parcel-answer">
      <h2>이 상자의 운송장 번호는 무엇일까요?</h2>
      <div class="control-row" role="group" aria-label="운송장 출력 형식"
        @keydown.space.stop @keydown.esc.stop.prevent="$event.target.blur()" @touchstart.stop @touchend.stop>
        <button type="button" data-ocr-mode="box" :aria-pressed="mode === 'box'" @click="mode = 'box'">글자 위치 찾기</button>
        <button type="button" data-ocr-mode="read" :aria-pressed="mode === 'read'" @click="mode = 'read'">글자 읽기 (OCR)</button>
      </div>
      <div class="parcel-result" aria-live="polite">
        <template v-if="mode === 'box'">
          <span>출력 예시 · 글자 영역</span>
          <strong>왼쪽 {{ output.box.x }}, 위 {{ output.box.y }} · {{ output.box.width }}×{{ output.box.height }}</strong>
          <p>박스는 어디에 있는지만 알려 줍니다.</p>
        </template>
        <template v-else>
          <span>출력 예시 · 문자열</span>
          <code data-ocr-text>{{ output.text }}</code>
          <p>두 번째는 알파벳 O가 아니라 <b>숫자 0</b>입니다.</p>
        </template>
      </div>
      <p class="ocr-note">OCR(광학 문자 인식)은 이미지 속 글자를 문자열로 바꿉니다.</p>
    </div>
  </div>
</template>

<style scoped>
.parcel-ocr { display:grid; grid-template-columns: 1fr 1fr; align-items:center; gap:24px; padding-block:4px; }
.parcel-photo { text-align:center; }
.parcel-photo svg { display:block; width: min(100%,360px); margin:0 auto; }
.parcel-photo figcaption { font-size: 14px; }
.parcel-label { font-size: 13px; fill:#4d6177; font-weight:700; }
.parcel-photo .parcel-code { font-family: ui-monospace,monospace; font-size:36px; font-weight:800; fill:#172c46; letter-spacing:1px; }
.ocr-box { fill:none; stroke:#147465; stroke-width:3; stroke-dasharray:7 4; }
.parcel-answer { display:grid; gap:10px; }
.parcel-answer h2 { font-size:20px; }
.parcel-result { display:grid; gap:3px; min-height:90px; padding:8px 11px; border-left:3px solid #479485; background:#edf6f3; }
.parcel-result > span { font-size:14px; color:var(--lecture-muted); }
.parcel-result strong { font-size:20px; color:var(--lecture-ink); }
.parcel-result code { font-size:29px; font-weight:750; color:#145d62; }
.parcel-result p, .ocr-note { font-size:15px; color:var(--lecture-muted); }
</style>
