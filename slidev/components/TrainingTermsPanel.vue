<script setup>
import { trainingCounts as c, sgdExample as s, lossExamples, epochAxis, lossAxis } from '../lesson/training-terms.js'
defineProps({ topic: { type: String, required: true } })
const x = epoch => 28 + (epoch - epochAxis[0]) / (epochAxis[1] - epochAxis[0]) * 178
const y = value => 112 - (value - lossAxis[0]) / (lossAxis[1] - lossAxis[0]) * 101
const validation = lossExamples.find(item => item.id === 'overfit').validation
const minimum = Math.min(...validation)
const bestEpoch = validation.indexOf(minimum) + 1
const line = values => values.map((v, i) => [x(i+1), y(v)].join(',')).join(' ')
</script>

<template>
  <section class="term-sheet" :data-training-topic="topic">
    <template v-if="topic === 'counts'">
      <p class="eyebrow">P38의 사진 묶음으로 돌아가면</p>
      <h2>700장을 한 바퀴 보려면 몇 번 바꿀까요?</h2>
      <div class="counts-row" aria-label="학습 사진 700장을 100장씩 일곱 묶음으로 나눈 그림">
        <div v-for="n in c.batches" :key="n" class="batch"><small>묶음 {{ n }}</small><b>{{ c.batchSize }}장</b></div>
      </div>
      <dl class="three-terms">
        <div><dt>배치 <small>Batch</small></dt><dd>한 번에 보는 묶음<br/><b>사진 100장</b></dd></div>
        <div><dt>스텝 <small>Step</small></dt><dd>가중치를 바꾼 한 번<br/><b>여기선 1묶음 = 1회</b></dd></div>
        <div><dt>에폭 <small>Epoch</small></dt><dd>학습 사진 한 바퀴<br/><b>7묶음 = 7회 갱신</b></dd></div>
      </dl>
      <p class="callout">같은 700장을 세 바퀴 돌면 <strong>{{ c.epochs }}에폭 × {{ c.batches }}회 = {{ c.updates }}회 갱신</strong></p>
      <p class="hint">검증 {{ c.validation }}장과 테스트 {{ c.test }}장은 가중치를 바꾸는 데 쓰지 않습니다.</p>
    </template>
    <template v-else-if="topic === 'update'">
      <p class="eyebrow">P42의 숫자 예제 · 가중치 W 하나</p>
      <h2>기울기를 구한 뒤 가중치를 바꿉니다</h2>
      <div class="update-flow"><div><b>역전파</b><span>기울기는 <strong>−12</strong>입니다. W를 조금 키우면 손실이 줄어듭니다. 아직 W는 그대로 0.5입니다.</span></div><i aria-hidden="true">→</i><div><b>옵티마이저 <small>Optimizer</small></b><span>기울기를 받아 <strong>W를 어떻게 바꿀지</strong> 정합니다.</span></div></div>
      <div class="ruler" role="img" aria-label="같은 출발 가중치 0.5에서 학습률 0.05이면 1.1까지, 0.10이면 1.7까지 이동">
        <div v-for="choice in s.choices" :key="choice.rate" class="run"><b>학습률 {{ choice.rate.toFixed(2) }}</b><span class="start">{{ s.weight.toFixed(1) }}</span>
          <div class="track"><i :style="{ width: (choice.end - s.weight) / (2 - s.weight) * 100 + '%' }"></i><strong>{{ choice.end.toFixed(1) }}</strong></div>
          <span>목표 W = 2</span></div>
      </div>
      <p class="callout">확률적 경사하강법(SGD) 한 걸음　 <b>새 W = 현재 W − 학습률 × 기울기</b></p>
      <p class="hint">학습률(learning rate)은 한 걸음의 크기를 조절합니다. 큰 걸음이 항상 더 좋은 것은 아닙니다.</p>
    </template>
    <template v-else>
      <p class="eyebrow">같은 과제 · 같은 축 · 설명용 가상 손실</p>
      <h2>학습 사진과 처음 보는 검증 사진을 함께 보면?</h2>
      <p class="key"><span><i></i>학습 손실</span><span><i class="dash"></i>검증 손실</span><small>손실은 낮을수록 좋습니다.</small></p>
      <div class="charts">
        <figure v-for="item in lossExamples" :key="item.id" :data-fit-state="item.id">
          <h3>{{ item.title }}</h3><small>{{ item.sub }}</small>
          <svg viewBox="0 0 225 140" role="img" :aria-label="item.title + ': ' + item.takeaway">
            <path d="M28 11H206 M28 62H206 M28 112H206" stroke="#d2dfdf" stroke-dasharray="2 3" fill="none"/>
            <path d="M28 11V112H206" stroke="#566975" fill="none"/>
            <g class="ticks"><text x="22" y="16" text-anchor="end">1</text><text x="22" y="115" text-anchor="end">0</text><text x="28" y="131">1</text><text x="206" y="131" text-anchor="end">8 에폭</text></g>
            <polyline :points="line(item.train)" fill="none" stroke="#11558b" stroke-width="3.3" stroke-linejoin="round"/>
            <polyline :points="line(item.validation)" fill="none" stroke="#a34608" stroke-width="3.3" stroke-dasharray="7 4" stroke-linejoin="round"/>
            <g v-if="item.id === 'overfit'" data-validation-minimum>
              <line :x1="x(bestEpoch)" :x2="x(bestEpoch)" :y1="y(minimum)" y2="112" stroke="#a34608" stroke-dasharray="3 3"/>
              <circle :cx="x(bestEpoch)" :cy="y(minimum)" r="5" stroke="#a34608" fill="white" stroke-width="2.5"/>
              <text :x="x(bestEpoch)" y="131" text-anchor="middle" class="best-epoch">{{ bestEpoch }}</text>
            </g>
          </svg>
          <figcaption>{{ item.takeaway }}</figcaption>
        </figure>
      </div>
      <p class="hint">오른쪽 그래프에서 검증 손실은 {{ bestEpoch }}에폭에 {{ minimum }}로 가장 낮습니다. 검증 결과로 모델을 고르고 별도 테스트로 평가합니다.</p>
    </template>
  </section>
</template>

<style scoped>
.term-sheet { color: var(--lecture-ink); width: 100%; }
.term-sheet :is(h2,h3,p,dl,dd,figure) { margin: 0; }
.term-sheet h2 { font-size: 25px; line-height: 1.25; }
.term-sheet .eyebrow { color: #40636f; font-size: 13px; font-weight: 700; margin-bottom: 5px; }
.counts-row, .three-terms, .charts { display: grid; gap: 10px; margin: 14px 0; }
.counts-row { grid-template-columns: repeat(7,1fr); }
.batch { display: grid; text-align: center; border: 1px solid #8dafae; border-top: 5px solid #287777; background: #eef6f4; border-radius: 5px; padding: 7px; }
.batch small, .term-sheet small { color: #425969; font-size: 13px; }
.batch b { font-size: 20px; }
.three-terms,.charts { grid-template-columns: repeat(3,1fr); }
.three-terms > div, .charts figure, .update-flow > div { padding: 9px 12px; background: #fff; border: 1px solid #bfd0d2; border-radius: 8px; }
.three-terms dt { font-size: 18px; font-weight: 780; }
.three-terms dd, .update-flow span { font-size:16px; line-height:1.55; }
.term-sheet .callout { background:#e4f0f1; border-left:4px solid #287777; padding:8px 12px; font-size:18px; }
.term-sheet .hint { font-size:14px; color:#435563; margin-top:7px; line-height:1.4; }
.update-flow { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:12px; margin:13px 0; }
.update-flow > div { display:grid; } .update-flow b {font-size:19px;} .update-flow i {font-style:normal; font-size:23px;}
.ruler { display:grid; gap:9px; margin:11px 0 14px; }
.run { display:flex; gap:9px; align-items:center; font-size:17px; } .run b { min-width:125px; }
.track { display:flex; align-items:center; width:50%; gap:10px; height:24px; border-right:2px solid #956234; background:linear-gradient(#b5c8d4,#b5c8d4) center/100% 1px no-repeat; }
.track strong { background:white; padding:0 3px; }
.run i { display:block; height:4px; background:#176b75; position:relative; }
.run i::after { content:''; position:absolute; right:0; top:-4px; border:6px solid transparent; border-right:0; border-left:9px solid #176b75; }
.key, .key span {display:flex; align-items:center; gap:8px; } .term-sheet .key { gap:22px; margin-top:9px; font-size:15px; }
.key i { display:inline-block; width:30px; border-top:3px solid #11558b; } .key i.dash { border-top-style:dashed; border-color:#a34608; }
.charts {gap:10px; margin:9px 0 4px;} .charts h3 {font-size:19px; line-height:1.25;} .charts small {display:block;}
.charts svg {width:100%; height:122px;display:block;} .charts .best-epoch { fill:#923c0c; font:700 13px sans-serif; } .charts .ticks { fill:#3c5260;font:12px sans-serif; }
.charts figcaption { font-size:15px;line-height:1.4; font-weight:600; }
</style>
