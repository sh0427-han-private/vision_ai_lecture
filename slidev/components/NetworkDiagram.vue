<script setup>
import { computed, useId } from 'vue'
import { features, rows } from '../lesson/dense-example.js'
const signedFactor = value => value < 0 ? `(−${Math.abs(value)})` : value

const props = defineProps({ mode: { type: String, required: true } })
const training = computed(() => props.mode === 'training')
const compact = computed(() => training.value || props.mode === 'inference')
const arrow = useId()
// Centres of the three trainable layers in cnn_apple_architecture.svg's 1280-unit viewBox.
const layers = { 'conv-a': 206, 'conv-b': 628, head: 1039 }
</script>

<template>
  <div class="network-diagram" :class="{ 'network-pair': compact }">
    <ArchitectureFigure :compact="compact" :show-classifier-label="mode === 'backbone'" :highlight="compact ? Object.keys(layers) : []" />
    <template v-if="compact">
      <svg class="weight-path" viewBox="0 0 1280 228" role="img"
        :aria-label="training ? '역전파로 손실의 기울기를 구하고, 옵티마이저가 Conv A, Conv B, Dense 2의 가중치를 갱신합니다.' : '세 층의 가중치를 고정한 채 새 사진의 점수만 계산합니다. 알림 기준은 배포 전 검증에서 정합니다.'">
        <defs>
          <marker :id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6 Z" fill="#16735d" />
          </marker>
        </defs>
        <g v-if="training">
          <g fill="none" stroke="#16735d" stroke-width="3">
            <path v-for="d in ['M1205 0V102', 'M884 164H851', 'M434 164H401']" :key="d" :d="d" :marker-end="`url(#${arrow})`"/>
            <path d="M206 104V52H1039" />
            <path v-for="(x, name) in layers" :key="name" :data-update-target="name"
              :d="`M${x} 52V5`" :marker-end="`url(#${arrow})`"/>
          </g>
          <rect x="895" y="114" width="382" height="106" rx="6"/>
          <rect x="445" y="114" width="390" height="106" rx="6" class="backward"/>
          <rect x="3" y="114" width="382" height="106" rx="6" class="updated"/>
          <text x="1086" y="157">손실 계산</text>
          <text x="1086" y="192" class="detail">예측 점수와 정답을 비교합니다</text>
          <text x="640" y="157">역전파</text>
          <text x="640" y="192" class="detail">출력부터 거슬러 기울기를 구합니다</text>
          <text x="194" y="157">옵티마이저 · 갱신</text>
          <text x="194" y="192" class="detail">가중치와 편향을 바꿉니다</text>
        </g>
        <g v-else>
          <g v-for="(x, name) in layers" :key="name" :data-fixed-target="name">
            <path :d="`M${x} 0V24`" stroke="#51718f" stroke-width="3" />
            <text :x="x" y="58" class="fixed">가중치 고정</text>
          </g>
          <rect x="3" y="114" width="1274" height="106" rx="6"/>
          <text x="640" y="157">현장 추론 · 새 사진 → 점수 → 알림 여부</text>
          <text x="640" y="192" class="detail">배포 전에 검증 자료로 정한 기준을 그대로 씁니다. 새 사진의 정답은 필요하지 않습니다.</text>
        </g>
      </svg>
    </template>
    <section v-else class="dense-example" aria-label="가상 검사 모델의 출력부 계산 예시">
      <div class="dense-input">
        <b>특징 추출기 · GAP로 채널별 평균 16개</b>
        <span>설명용 숫자: [{{ features[0] }}, {{ features[1] }}, 0, …, 0] · 나머지 14개는 0</span>
      </div>
      <svg viewBox="0 0 48 52" aria-hidden="true"><path d="M1 26H13L33 10H44m-6-5 7 5-7 5M13 26l20 16h11m-6-5 7 5-7 5" /></svg>
      <div class="dense-head">
        <b>분류기 · Dense 2 (점수마다 다른 가중치·편향)</b>
        <div class="dense-row" v-for="row in rows" :key="row.label">
          <span>{{ row.label }}</span>
          <code>{{ features[0] }}×{{ signedFactor(row.weights[0]) }} + {{ features[1] }}×{{ signedFactor(row.weights[1]) }} + 편향 {{ row.bias }} = <strong>{{ row.score }}</strong></code>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.network-pair { gap: 0; }
.weight-path { width: 100%; display: block; }
.weight-path rect { fill: var(--lecture-surface); stroke: var(--lecture-line); stroke-width: 2; }
.weight-path .backward { fill:#fff1e4; stroke:#c58053; }
.weight-path .updated { fill: #e9f6f0; stroke: #85bcaf; }
.weight-path text { fill: var(--lecture-ink); font-size: 27px; font-weight: 720; text-anchor: middle; }
.weight-path .detail { font-size: 22px; font-weight: 500; }
.weight-path .fixed { font-size: 23px; fill: var(--lecture-accent); }
.dense-example { display:grid;grid-template-columns:minmax(0,.9fr) 40px minmax(0,1.15fr);gap:7px;align-items:center;padding:5px 10px;border-left:3px solid #4d837a;background:#eef5f3;color:#23464c;font-size:15px;line-height:1.3; }
.dense-input,.dense-head { display:grid;gap:2px; }
.dense-example svg { width:100%;fill:none;stroke:#487b71;stroke-width:2; }
.dense-row { display:flex;align-items:baseline;gap:10px; }
.dense-row span { font-weight:700; }
.dense-row code { font:inherit;font-variant-numeric:tabular-nums;white-space:nowrap; }
</style>
