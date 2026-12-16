<script setup>
import { computed, onMounted, ref } from 'vue'
import { apple } from '../lesson/assets.js'
import { range, isBrown, dimPixel } from '../lesson/brown.js'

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
        <strong :class="{ miss: !isBrown(pixel) }">{{ isBrown(pixel) ? '후보' : '놓침' }}</strong>
      </figcaption>
    </figure>
    <section>
      <h2>{{ compare ? '같은 규칙인데 왜 놓쳤을까요?' : '갈색 후보를 고르는 규칙' }}</h2>
      <div class="limits">
        <span v-for="([lo,hi],i) in range" :key="i">{{ 'RGB'[i] }} {{ lo }}~{{ hi }}</span>
      </div>
      <p v-if="compare">밝기를 낮추자 R과 G가 하한보다 작아졌습니다.</p>
      <p v-else>R, G, B가 모두 범위 안에 있어야 이 점을 후보로 남깁니다.</p>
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
.limits span { padding:9px 12px; background:#edf5fa }
.compare .limits { flex-direction:column; font-size:15px; margin:12px 0 }
.compare .limits span { padding:4px 12px }
.compare p { font-size:16px }
</style>
