<script setup>
import { computed, onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
import { range, isBrown, dimPixel, inRange, countChecks } from '../lesson/brown.js'

const props = defineProps({ compare: Boolean })
const rgb = ref()
const error = ref('')
onMounted(async () => {
  try {
    const image = new Image()
    image.src = apple
    await image.decode()
    const ctx = document.createElement('canvas').getContext('2d')
    ctx.drawImage(image, 589, 224, 1, 1, 0, 0, 1, 1)
    rgb.value = Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3))
  } catch {
    error.value = '사과 사진의 색을 읽지 못했습니다.'
  }
})
const examples = computed(() => props.compare ? [rgb.value, dimPixel(rgb.value)] : [rgb.value])
const x = value => 28 + value * 2.02
const ordinate = i => 24 + i*39
</script>

<template>
  <div v-if="rgb" class="rule" :class="{ compare }">
    <figure v-for="(pixel,i) in examples" :key="i">
      <div>
        <AppleView crop="449.5 136.5 280 175" :filter="i ? 'brightness(.48)' : ''"/>
        <span class="photo-marker point" />
      </div>
      <figcaption>
        <span>{{ i ? '밝기 × 0.48' : '반점 한 점' }}</span>
        <i :style="{ background: 'rgb(' + pixel.join(',') + ')' }"/>
        <b class="example-rgb">{{ pixel.join(' · ') }}</b>
        <strong :class="{ miss: !isBrown(pixel) }">{{ isBrown(pixel) ? '후보' : '제외' }}</strong>
      </figcaption>
    </figure>
    <section>
      <h2>{{ compare ? '왜 이 점이 빠졌을까요?' : '갈색 후보를 고르는 규칙' }}</h2>
      <svg v-if="compare" class="threshold-ranges" viewBox="0 0 296 146" role="img" aria-label="같은 RGB 허용 구간에 밝기 변화 전의 점과 변화 뒤의 사각형을 놓았습니다. 낮아진 R과 G는 구간 밖, B는 안입니다. 가로축은 값이 작을수록 왼쪽입니다.">
        <g v-for="([lo,hi],i) in range" :key="i" :transform="'translate(0 '+ ordinate(i)+')'">
          <text x="9" y="4">{{ 'RGB'[i] }}</text>
          <path d="M28 0H281" stroke="#aabace" stroke-width="2"/>
          <path :d="'M'+x(lo)+' 0H'+ x(hi)" stroke="#7db79d" stroke-width="8" />
          <text :x="x(lo)" y="16">{{ lo }}</text><text :x="x(hi)" y="16">{{ hi }}</text>
          <circle :cx="x(rgb[i])" cy="0" r="4.5" fill="#1a5f9a" stroke="white"/>
          <rect :x="x(examples[1][i])-4" y="-4" width="8" height="8" :fill="inRange(examples[1][i],i) ? '#174c41' : '#ab531e'" stroke="#fff"/>
        </g>
        <text x="131" y="141">● 원본　■ 어두운 예</text>
      </svg>
      <div v-else class="limits">
        <span v-for="([lo,hi],i) in range" :key="i"><b>{{ 'RGB'[i] }} {{ rgb[i] }}</b><small>허용 {{ lo }}~{{ hi }}</small></span>
      </div>
      <p v-if="compare">같은 규칙인데, 어두워진 사진에서 R과 G의 숫자가 범위를 벗어났어요.</p>
      <p v-else>이 예에서는 색 숫자 셋이 모두 허용 범위 안에 들어야 해요.</p>
      <p data-rule-checks :data-rule-result="isBrown(examples.at(-1)) ? 'candidate' : 'excluded'"><strong>{{ range.length }}개 중 {{ countChecks(examples.at(-1)) }}개 통과 → {{ isBrown(examples.at(-1)) ? '후보' : '제외' }}</strong></p>
    </section>
  </div>
  <p v-else role="status">{{ error || '반점의 색을 읽고 있습니다.' }}</p>
</template>

<style scoped>
.rule { display:grid; grid-template-columns:368px 1fr; gap:35px; align-items:center; font-variant-numeric:tabular-nums }
.rule.compare { grid-template-columns: repeat(2, 267px) 1fr; gap:15px }
.rule figure div { position:relative; aspect-ratio:1.6 }
.rule .apple-view { border-radius:4px }
.rule .photo-marker { left:50%; top:50%; outline-color:#ffe16a; border-color:#181e36 }
.rule figcaption { display:flex; align-items:center; gap:10px; font-size:16px }
.rule i { display:inline-block; width:18px; height:18px }
.rule strong { margin-left:auto; color:var(--lecture-accent); background:#e8f5f1; padding:3px 9px; border-radius:4px }
.rule .miss { color:#943604; background:#fff0df }
.rule section { padding-left:12px }
.rule h2 { font-size:23px }
.compare h2 { font-size:19px }
.rule p { max-width:352px; font-size:17px; color:var(--lecture-muted) }
.limits { display:flex; gap:6px; margin:18px 0; font-size:18px; font-weight:650; color:var(--lecture-accent) }
.limits span { display:grid; gap:2px; padding:8px 12px; background:#edf5fa }
.limits small { font-size:12px; font-weight:600; color:var(--lecture-muted); white-space:nowrap }
[data-rule-checks] { margin-top:9px !important }
.compare .limits { flex-direction:column; font-size:15px; margin:12px 0 }
.compare .limits span { padding:4px 12px }
.compare p { font-size:16px }
.threshold-ranges { width:100%; height:135px; display:block; margin-top:5px }
.threshold-ranges text { text-anchor:middle; fill:#345477; font-size:12px; font-weight:650 }
</style>
