<script setup>
import { useId } from 'vue'
import { apple } from '../lesson/assets.js'
import { featureSamples, supervisedBoundary } from '../lesson/teaching-visual-values.js'

defineProps({ branches: Boolean })
const arrow = useId()
const axis = value => 57 + value * 75
</script>

<template>
  <figure>
    <svg v-if="!branches" data-transfer-flow viewBox="0 0 872 271" role="img" aria-label="새 사과 사진을 이미 학습된 특징 추출부에 넣습니다. 앞부분은 고정하고 새 정답으로 분류부 가중치만 갱신합니다.">
      <defs>
        <marker :id="arrow" markerWidth="7" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#507895"/></marker>
      </defs>
      <rect x="1" y="3" width="231" height="165" rx="5" class="panel"/>
      <rect x="272" y="3" width="263" height="165" rx="5" class="panel"/>
      <rect x="574" y="3" width="297" height="165" rx="5" class="panel trained"/>
      <text x="116" y="28" class="caption">새 사과 사진</text>
      <image :href="apple" x="27" y="42" width="178" height="110" preserveAspectRatio="xMidYMid slice"/>
      <text x="403" y="28" class="caption">사전학습 특징 추출부</text>
      <g stroke="#5a91ab" stroke-width="2">
        <rect x="359" y="54" width="68" height="50" fill="#ddebf5"/>
        <rect x="368" y="62" width="68" height="50" fill="#b9d7e9"/>
        <rect x="377" y="70" width="68" height="50" fill="#86b0ce"/>
        <path d="M394 70v50m17-50v50m17-50v50m-51-33h68m-68 16h68" fill="none"/>
      </g>
      <text x="403" y="147" data-weight-action="fixed">가중치 고정</text>
      <text x="722" y="28" class="caption">새 분류부</text>
      <path d="M622 70L688 66 M622 70L688 108 M622 89L688 66 M622 89L688 108 M622 108L688 66 M622 108L688 108" stroke="#5e9c92" stroke-width="2"/>
      <g fill="#1d7966">
        <circle v-for="y in [70,89,108]" :key="y" cx="622" :cy="y" r="4"/>
        <circle cy="66" cx="688" r="6"/><circle cy="108" cx="688" r="6"/>
      </g>
      <text x="779" y="71">정상 점수</text><text x="779" y="113">불량 점수</text>
      <text x="722" y="147" data-weight-action="update">가중치 갱신</text>
      <g stroke="#507895" stroke-width="2.6" fill="none">
        <path d="M240 85H263" :marker-end="`url(#${arrow})`"/>
        <path d="M544 85H565" :marker-end="`url(#${arrow})`"/>
        <path d="M228 231H550" :marker-end="`url(#${arrow})`"/>
        <path d="M819 176V212" :marker-end="`url(#${arrow})`"/>
        <path d="M618 212V176" :marker-end="`url(#${arrow})`"/>
      </g>
      <rect x="1" y="218" width="219" height="31" rx="4" class="label"/>
      <text x="110" y="239">사람이 붙인 정답</text>
      <rect x="559" y="218" width="312" height="31" rx="4" class="label"/>
      <text x="715" y="239">예측과 정답을 비교해 손실 계산</text>
    </svg>

    <svg v-else data-feature-branches viewBox="0 0 872 290" role="img" aria-label="같은 네 특징값 1, 2, 8, 9. 지도 분류는 라벨로 경계를 맞추고 비지도는 값이 가까운 것끼리 묶습니다.">
      <defs>
        <marker :id="arrow" markerWidth="7" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="#507895"/></marker>
      </defs>
      <text x="19" y="18" class="branch-heading">사과 사진 4장의 특징값 예시</text>
      <line x1="73" y1="55" x2="794" y2="55" class="axis"/>
      <g v-for="{ value } in featureSamples" :key="value">
        <circle :cx="axis(value)" cy="55" r="6" fill="#52718a"/>
        <text :x="axis(value)" y="43">{{ value }}</text>
      </g>
      <g stroke="#507895" stroke-width="2.2" fill="none">
        <path d="M435 67V84H207V106" :marker-end="`url(#${arrow})`"/>
        <path d="M435 84H662V106" :marker-end="`url(#${arrow})`"/>
      </g>
      <rect x="1" y="113" width="424" height="174" rx="5" class="panel"/>
      <rect x="447" y="113" width="424" height="174" rx="5" class="panel trained"/>
      <text x="19" y="139" class="branch-heading">정답 있음 · 분류 기준 맞추기</text>
      <text x="465" y="139" class="branch-heading">정답 없음 · 가까운 값 묶기</text>
      <line x1="35" y1="228" x2="396" y2="228" class="axis"/>
      <line x1="480" y1="228" x2="841" y2="228" class="axis"/>
      <line :x1="axis(supervisedBoundary) / 2" :x2="axis(supervisedBoundary) / 2" y1="175" y2="249" stroke="#3c6184" stroke-width="2" stroke-dasharray="4 4"/>
      <rect x="490" y="193" width="78" height="62" rx="4" fill="#dbeafb" stroke="#88acd0"/>
      <rect x="752" y="193" width="78" height="62" rx="4" fill="#d4eee2" stroke="#80af9e"/>
      <g v-for="{ value, defective, cluster } in featureSamples" :key="value">
        <circle v-if="!defective" :cx="axis(value)/2" cy="228" r="6" fill="#24776c"/>
        <rect v-else :x="axis(value)/2-6" y="222" width="12" height="12" fill="#9d5c2a"/>
        <text :x="axis(value)/2" y="209">{{ value }}</text>
        <text :x="axis(value)/2 - (value === 8 ? 3 : 0)" y="254" class="label-text">{{ defective ? '불량' : '정상' }}</text>
        <circle :cx="445 + axis(value)/2" cy="228" r="6" fill="#52718a"/>
        <text :x="445 + axis(value)/2" y="214" :data-cluster="cluster">{{ value }}</text>
      </g>
      <text x="327" y="169" class="label-text">이 예의 기준 8.5</text>
      <text x="530" y="274" class="label-text">묶음 A</text>
      <text x="791" y="274" class="label-text">묶음 B</text>
    </svg>
    <figcaption>{{ branches ? '설명용 특징값입니다. 불량 점수나 모델의 실측값은 아닙니다.' : '특징 맵은 개념도입니다. 이 방법은 이미 배운 층은 고정하고 분류부만 학습합니다.' }}</figcaption>
  </figure>
</template>

<style scoped>
figure svg { width: 100%; display: block; }
figure text { fill: var(--lecture-ink); font-size: 16px; text-anchor: middle; font-weight: 600; }
.caption, .branch-heading { font-size: 19px; font-weight: 740; }
.branch-heading { text-anchor: start; }
.label-text { font-size: 14px; fill: var(--lecture-muted); }
.panel { fill: var(--lecture-surface); stroke: var(--lecture-line); }
.trained { fill: #ebf6f1; stroke: #9dc4b5; }
.label { fill: #f6efdf; stroke: #d2b98e; }
.axis { stroke: #afc4d5; stroke-width: 2; }
[data-weight-action='fixed'] { fill: #42638a; }
[data-weight-action='update'] { fill: #12695a; }
</style>
