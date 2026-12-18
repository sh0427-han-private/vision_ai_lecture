<script setup>
import { computed, useId } from 'vue'

const props = defineProps({ mode: { type: String, required: true } })
const training = computed(() => props.mode === 'training')
const compact = computed(() => training.value || props.mode === 'inference')
const arrow = useId()
// Centres of the three trainable layers in cnn_apple_architecture.svg's 1280-unit viewBox.
const layers = { 'conv-a': 206, 'conv-b': 628, head: 1039 }
</script>

<template>
  <div class="network-diagram" :class="{ 'network-pair': compact }">
    <ArchitectureFigure :compact="compact" :highlight="compact ? Object.keys(layers) : []" />
    <template v-if="compact">
      <svg class="weight-path" viewBox="0 0 1280 228" role="img"
        :aria-label="training ? '예측과 정답으로 구한 손실을 역전파해 Conv A, Conv B, Dense 2의 가중치를 갱신합니다.' : '세 층의 가중치를 고정한 채 새 사진의 점수만 계산합니다. 검증할 때는 그 뒤에 정답과 비교합니다.'">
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
          <rect x="445" y="114" width="390" height="106" rx="6"/>
          <rect x="3" y="114" width="382" height="106" rx="6" class="updated"/>
          <text x="1086" y="157">손실 계산</text>
          <text x="1086" y="192" class="detail">예측 점수와 정답을 비교합니다</text>
          <text x="640" y="157">역전파</text>
          <text x="640" y="192" class="detail">가중치마다 손실의 기울기를 구합니다</text>
          <text x="194" y="157">옵티마이저 · 갱신</text>
          <text x="194" y="192" class="detail">기울기를 받아 가중치를 바꿉니다</text>
        </g>
        <g v-else>
          <g v-for="(x, name) in layers" :key="name" :data-fixed-target="name">
            <path :d="`M${x} 0V24`" stroke="#51718f" stroke-width="3" />
            <text :x="x" y="58" class="fixed">가중치 고정</text>
          </g>
          <rect x="3" y="114" width="1274" height="106" rx="6"/>
          <text x="640" y="157">검증은 예측이 끝난 뒤에 합니다</text>
          <text x="640" y="192" class="detail">검증용 예측과 정답을 비교해 어느 점수부터 불량 알림을 낼지 고릅니다</text>
        </g>
      </svg>
    </template>
    <p v-else class="network-note"><strong>특징 추출부(Backbone)</strong>는 사진의 단서를 모으고, <strong>출력부(Head)</strong>는 그 단서로 검사 점수 두 개를 계산합니다.</p>
  </div>
</template>

<style scoped>
.network-pair { gap: 0; }
.weight-path { width: 100%; display: block; }
.weight-path rect { fill: var(--lecture-surface); stroke: var(--lecture-line); stroke-width: 2; }
.weight-path .updated { fill: #e9f6f0; stroke: #85bcaf; }
.weight-path text { fill: var(--lecture-ink); font-size: 27px; font-weight: 720; text-anchor: middle; }
.weight-path .detail { font-size: 22px; font-weight: 500; }
.weight-path .fixed { font-size: 23px; fill: var(--lecture-accent); }
</style>
