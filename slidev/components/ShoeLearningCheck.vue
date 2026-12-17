<script setup>
import { useLectureChoice } from '../lesson/useLectureStep.js'
import { computed } from 'vue'
import { maskedShoe } from '../lesson/representation-examples.js'

const selected = useLectureChoice([null, 'masked'])
const choices = [
  { id: 'category', name: '사람이 붙인 종류', use: '새 사진의 종류를 맞히기', evidence: '학습 목표 · 사람이 붙인 ‘운동화’', note: '사람이 붙인 종류가 지도 학습의 정답입니다.' },
  { id: 'similarity', name: '가까운 사진의 특징', use: '기존 사진을 거리순으로 찾기', evidence: '이미 만든 특징으로 검색 · 가중치 고정', note: '이미 만든 특징의 거리를 계산할 뿐 가중치를 바꾸지 않습니다.' },
  { id: 'masked', name: '같은 사진의 원래 픽셀', use: '가린 칸의 값을 맞히기', evidence: '학습 목표 · 가렸던 자리의 픽셀', note: '같은 사진의 원래 픽셀을 정답으로 쓰는 자기지도 학습입니다.' },
]
const result = computed(() => choices.find(choice => choice.id === selected.value))
</script>

<template>
  <div class="lecture-interaction learning-check" @keydown.escape.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <div class="learning-card-grid" role="group" aria-label="가린 칸을 맞힐 때 쓸 학습 목표 고르기">
      <button v-for="choice in choices" :key="choice.id" type="button" :data-learning-choice="choice.id"
        :aria-pressed="selected===choice.id" @click="selected=choice.id">
        <strong>{{ choice.name }}</strong>
        <div class="check-graphic">
          <template v-if="choice.id==='category'">
            <LearningShoe shoe="A" decorative/>
            <span class="shoe-name-tag">운동화</span>
          </template>
          <template v-else-if="choice.id==='similarity'">
            <LearningShoe shoe="A" decorative/><b aria-hidden="true">↔</b><LearningShoe shoe="B" decorative/>
          </template>
          <template v-else>
            <LearningShoe :shoe="maskedShoe" masked decorative/><b aria-hidden="true">→</b>
            <LearningShoe v-if="result?.id==='masked'" :shoe="maskedShoe" patch decorative/>
            <span v-else class="unshown-shoe-answer" aria-label="가린 자리의 정답 그림은 아직 비공개">?</span>
          </template>
        </div>
        <span class="learning-use">{{ choice.use }}</span>
        <small v-if="result">{{ choice.evidence }}</small>
      </button>
    </div>
    <div class="result-panel" aria-live="polite" :data-learning-answer="result ? (result.id==='masked' ? 'correct' : 'incorrect') : 'initial'">
      <b v-if="result">{{ result.id==='masked' ? '정답은 가린 자리의 원본입니다.' : '다른 용도의 정보입니다.' }} {{ result.note }}</b>
      <b v-else>사람이 이름을 붙이지 않았다면, 가린 칸을 맞힐 때 무엇을 정답으로 쓸까요?</b>
    </div>
  </div>
</template>

<style scoped>
.learning-check { display:grid; gap:13px; }
.learning-card-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:13px; }
.learning-card-grid button { display:grid; gap:7px; justify-items:center; align-content:start; padding:11px; min-height:169px; cursor:pointer; text-align:center; background:#f2f7fa; border:1px solid #d1dce9; border-top:3px solid #8aa8bf; border-radius:4px; }
.learning-card-grid button[aria-pressed='true'] { background:#e9f4ef; border-color:#568f80; }
.learning-card-grid button strong { color:#204965; font-size:17px; }
.check-graphic { width:100%; display:flex; justify-content:center; align-items:center; gap:5px; height:71px; }
.check-graphic .learn-shoe { width:min(41%,120px); height:66px; border-radius:4px; }
.check-graphic .learn-shoe[data-patch] { width:49px; height:46px; border:1px dashed #a77b33; }
.check-graphic b { color:#477691; }
.unshown-shoe-answer { display:grid; place-items:center; width:49px; height:46px; border:1px dashed #a77b33; border-radius:4px; color:#815624; font-size:24px; }
.shoe-name-tag, .learning-use { color:#19594f; font-size:15px; font-weight:700; }
.shoe-name-tag { padding:3px 7px; background:#daeae3; border:1px solid #91b7a8; border-radius:4px; }
.learning-card-grid small { color:var(--lecture-muted); font-size:13px; }
.learning-check .result-panel { padding:10px 13px; font-size:15px; }
</style>
