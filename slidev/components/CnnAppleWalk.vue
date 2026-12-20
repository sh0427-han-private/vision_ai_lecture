<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import photo from '../figures/cnn-apple/photo.png?url'
import input from '../figures/cnn-apple/input.png?url'
const props = defineProps({ scene: { type: Number, required: true } })
const root = ref(null)
const playback = ref('loading')
const scenes = [
  ['입력', '어떤 과일이 보이나요?', '세 후보 중 이 과일의 이름을 골라 보세요. 방금 배운 풀링을 사용하는 CNN도 같은 답을 낼까요?'],
  ['입력', '무엇을 보고 골랐나요?', '배도 초록색일 수 있습니다. 색 외에 어떤 단서가 더 보이나요? 표시한 단서는 사람이 고른 것입니다.'],
  ['입력', '공원 사진처럼 색을 세 장으로 나눕니다', '32×32칸으로 줄인 사진에서 한 칸마다 RGB 세 값을 읽습니다. 다음에는 이웃한 칸을 함께 봅니다.'],
  ['첫 번째 합성곱', '같은 곳을 보고도 왜 다른 무늬가 나올까요?', '필터마다 가중치가 달라 같은 창을 봐도 반응이 다릅니다. 특징 맵 4장에서 보라는 음수, 청록은 양수입니다.'],
  ['첫 번째 ReLU', '어떤 값이 사라질까요?', '4장 중 3번 맵을 봅니다. 보라색 음수는 0으로, 청록색 양수는 그대로입니다. 맵의 크기는 같습니다.'],
  ['첫 번째 풀링', '앞서 연습한 최댓값 찾기를 적용합니다', '3번 맵에서 네 칸의 최댓값만 남기면 32×32가 16×16으로 줄어듭니다. 각 맵을 따로 줄이므로 장수는 4장 그대로입니다.'],
  ['두 번째 합성곱', '이제 색 대신 앞에서 찾은 무늬를 조합합니다', '각 필터가 앞의 4장을 모두 읽습니다. 서로 다른 필터 16개를 쓰면 새로운 특징 맵 16장이 나옵니다.'],
  ['두 번째 ReLU', '두 번째 합성곱도 음수는 0으로 바꿉니다', '16장 중 15번 맵을 예로 들었습니다. 두 칸의 값을 비교해 보세요. 나머지 맵도 같은 규칙을 따릅니다.'],
  ['두 번째 풀링', '한 장의 크기는 또 얼마나 줄어들까요?', '이번에는 4번 맵에서 2×2 창마다 가장 큰 값을 따라가 보세요. 각 맵은 16×16에서 8×8로 줄고, 맵은 16장 그대로입니다.'],
  ['펼치기 · Flatten', '작은 맵 16장을 한 줄로 잇습니다', '8×8×16 = 1,024개입니다. 화면에는 첫 4장만 펼칩니다. 초록색으로 표시된 값은 어느 자리로 옮겨 갈까요?'],
  ['완전연결층 · FC', '숫자 1,024개로 과일을 어떻게 고를까요?', '과일마다 다른 가중치를 곱해 더하고 편향을 더합니다. 왼쪽 점은 16개만 그렸지만 1,024개 모두 세 점수에 쓰입니다.'],
  ['분류 · Softmax', '과일 세 종류의 점수를 비교합니다', '점수를 합계 100%인 비율로 바꿉니다. 가장 큰 값이 모델의 선택입니다. 이 비율은 검사 정확도를 뜻하지 않습니다.'],
  ['비교 실험', '같은 사과를 조금 어둡게 해도 답이 바뀔까요?', '가운데 6×6칸만 어둡게 바꿨습니다. 첫 합성곱의 반응과 마지막 순위 중 무엇이 달라졌는지 비교해 보세요.'],
]
let controller
let cancelled = false
onMounted(async () => {
  try {
    const [{ mountAppleWalk }, { default: model }] = await Promise.all([
      import('../lesson/cnn-apple-renderer.js'), import('../figures/cnn-apple/model.json?raw'),
    ])
    if (cancelled) return
    controller = mountAppleWalk(root.value, model, state => { playback.value = state })
    controller.show(props.scene)
  } catch {
    if (!cancelled) playback.value = 'error'
  }
})
watch(() => props.scene, n => controller?.show(n), { flush: 'post' })
onBeforeUnmount(() => {
  cancelled = true
  controller?.dispose()
})
</script>
<template>
<article class="lecture-slide cnn-walk" data-lecture-number="P34" data-concept="pool" ref="root" :data-cnn-scene="scene">
  <header class="cnn-head">
    <div class="cnn-context">
      <b>CNN　{{ scene + 1 }} / {{ scenes.length }}　·　{{ scenes[scene][0] }}</b>
      <span>설명용 고정 가중치</span>
      <a v-if="scene < 3" href="https://wwwn.cdc.gov/phil/Details.aspx?pid=13652" target="_blank" rel="noopener">사진 · Amanda Mills / CDC</a>
    </div>
    <h1 data-part="title">{{ scenes[scene][1] }}</h1>
    <div v-if="scene > 0 && scene < 12 && playback !== 'loading' && playback !== 'error'"
      class="cnn-controls lecture-interaction" @touchstart.stop @touchend.stop @keydown.space.stop @keydown.enter.stop
      @keydown.esc.stop.prevent="$event.target.blur()">
      <button type="button" @click.stop="controller.toggle()">{{ playback === 'playing' ? '일시 정지' : playback === 'paused' ? '계속 재생' : '다시 보기' }}</button>
      <button type="button" :disabled="playback === 'done'" @click.stop="controller.finish()">결과 보기</button>
    </div>
    <p class="cnn-guide" data-part="caption" aria-live="polite">{{ playback === 'error' ? '그림을 불러오지 못했습니다. 강의 페이지를 새로고침해 주세요.' : scenes[scene][2] }}</p>
  </header>
  <div class="cnn-visual">
    <canvas data-part="scan" role="img" aria-label="사과 사진 한 장" data-state="idle"></canvas>
    <template v-if="scene === 0 && playback !== 'error'">
      <aside class="cnn-choices">
        <b>세 가지 후보</b>
        <span>초록 사과</span><span>빨간 사과</span><span>배</span>
      </aside>
      <aside class="cnn-path">
        <b>사진 한 장에서 답까지</b>
        <ol><li>색을 숫자로 읽기</li><li>무늬를 찾고 모으기</li><li>세 점수 비교하기</li></ol>
        <small>다음 장면　→ 또는 Space</small>
      </aside>
    </template>
    <img data-part="photo" hidden :src="photo" alt=""><img data-part="apple" hidden :src="input" alt="">
<section data-part="comparison" aria-label="같은 사과, 부분 수정 전후 비교" hidden>
 <div class="cmpWrap">
 <div class="cmpGrid">
  <article><h3><span>01</span> 가운데 6×6칸의 밝기 변경</h3>
   <div class="cmpPhotos"><figure><div class="cpTile"><canvas data-part="cmpOrig" width="32" height="32" role="img" aria-label="원래 사과와 가운데 6×6칸 위치"></canvas><i></i></div><figcaption>원본</figcaption></figure><figure><div class="cpTile"><canvas data-part="cmpMod" width="32" height="32" role="img" aria-label="가운데 6×6칸만 어두워진 같은 사과"></canvas><i></i></div><figcaption>부분 수정</figcaption></figure></div>
   <p>테두리 안의 RGB만 <b>원래의 40%</b>로 줄였습니다. 나머지 픽셀과 가중치는 같습니다.</p></article>
  <article><h3><span>02</span> 첫 합성곱에서 달라진 곳</h3><div data-part="cmpMaps"></div><p data-part="cmpLegend"></p><small data-part="cmpScale"></small>
   <p>3×3 창이 바뀐 부분에 걸치면 반응이 달라질 수 있습니다. 그래서 영향 범위는 사방으로 한 칸씩 넓어진 <b>8×8</b>입니다.</p><small data-part="cmpReadout"></small></article>
  <article><h3><span>03</span> 최종 분류 비율</h3><div class="scoreKey"><i></i> 원본 &nbsp; <i></i> 부분 수정 · Softmax</div><div data-part="cmpScores"></div><small>막대는 모두 0~100%입니다. %p는 반올림 전 두 비율의 차이입니다.</small></article>
 </div><p class="cmpTake" data-part="cmpTake"></p></div>
</section>
  </div>
  <footer class="lecture-footer"><LectureFolio number="P34" /></footer>
</article>
</template>
<style scoped>
.cnn-walk{padding:19px 22px 10px;gap:4px}
.cnn-head { position: relative; padding: 0 6px 4px; }
.cnn-context { display: flex; gap: 16px; align-items: baseline; font-size: 13px; color: var(--lecture-muted); }
.cnn-context b { color: var(--lecture-blue); font-weight: 750; }
.cnn-context a { font-size: 12px; letter-spacing: 0 !important; text-decoration: underline; }
.slidev-layout.lecture .cnn-head h1 { font-size: 26px; margin: 3px 0 5px; }
.slidev-layout.lecture .cnn-guide { font-size: 16px; color: var(--lecture-muted); opacity: 1; }
.cnn-controls { position: absolute; right: 4px; top: 8px; display: flex; gap: 8px; }
.cnn-controls button { background: var(--lecture-accent); color: white; border: 1px solid var(--lecture-accent); border-radius: 5px; font-size: 15px; font-weight: 650; min-width: 86px; padding: 6px 10px; cursor: pointer; }
.cnn-controls button + button { color: var(--lecture-accent); background: white; }
.cnn-controls button:disabled { color: #637586; border-color: #b7c4ce; cursor: default; }
.cnn-controls button:focus-visible { outline: 3px solid #d58219; outline-offset: 2px; }
.cnn-visual{position:relative;flex:1;min-height:0;display:grid}
.cnn-choices, .cnn-path { position: absolute; top: 50%; transform: translateY(-50%); display: grid; gap: 10px; font-size: 18px; }
.cnn-choices { left: 5%; width: 19%; text-align: center; }
.cnn-choices span { border-bottom: 1px solid var(--lecture-line); padding: 6px 0; }
.cnn-path { right: 3%; width: 22%; }
.cnn-path ol { list-style: decimal; margin: 0; padding-left: 1.2em; line-height: 1.85; }
.cnn-path li::marker, .cnn-choices b, .cnn-path b { color: var(--lecture-accent); font-weight: 750; }
.cnn-path small { font-size: 14px; color: var(--lecture-muted); }
canvas[data-part=scan]{width:100%;height:100%;position:absolute;inset:0;display:block}
[data-part][hidden]{display:none!important}
.cnn-walk .lecture-footer{padding-top:3px}
.cnn-visual [data-part=comparison]{position:absolute;inset:0;display:grid;align-content:center}
.cmpWrap{width:100%;color:var(--lecture-ink)}
.cmpGrid{display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:14px}
.cmpGrid article{min-width:0;border-top:3px solid #6c99ac;background:var(--lecture-surface);padding:10px}
.cmpGrid h3{font-size:17px;font-weight:720;line-height:1.22;margin:0 0 10px}
.cmpGrid h3 span{font-size:13px;color:var(--lecture-blue);margin-right:3px}
.slidev-layout.lecture .cmpGrid p{font-size:15px;line-height:1.34;margin:6px 0}
.cmpGrid small{display:block;font-size:13px;line-height:1.3;color:#466174}
.cmpPhotos,[data-part=cmpMaps]{display:grid;grid-template-columns:1fr 1fr;gap:6px}
[data-part=cmpMaps]{grid-template-columns:repeat(4,1fr)}
.cmpGrid :deep(figure){margin:0;text-align:center}
.cmpGrid :deep(figcaption),.scoreKey{font-size:12px;color:#415a6d;font-weight:650}
.cpTile,.cmpGrid :deep(.mapTile){position:relative;border:1px solid #bccdd9;background:#f6fafc;aspect-ratio:1;max-width:102px;margin:auto}
.cpTile canvas,.cmpGrid :deep(.mapTile canvas){display:block;width:100%;height:100%;image-rendering:pixelated}
.cpTile i,.cmpGrid :deep(.mapTile i){position:absolute;left:40.625%;top:40.625%;width:18.75%;height:18.75%;outline:2px solid #193f51;box-shadow:inset 0 0 0 1px #fff}
.cmpGrid :deep(.mapTile i){left:37.5%;top:37.5%;width:25%;height:25%;outline:1px dashed #596d7e;box-shadow:none}
.cmpGrid :deep(figure b){font-size:12px}
.scoreKey i{display:inline-block;width:11px;height:6px;background:#71889a}
.scoreKey i:nth-of-type(2){background:#007f77}
.cmpGrid :deep(.scoreRow){display:grid;grid-template-columns:auto 1fr;align-items:center;gap:2px 4px;margin:12px 0}
.cmpGrid :deep(.scoreRow strong),.cmpGrid :deep(.vals){font-size:15px}
.cmpGrid :deep(.vals){text-align:right;white-space:nowrap}
.cmpGrid :deep(.vals b){color:#096c64}
.cmpGrid :deep(.cmpTrack){grid-column:1/-1;display:flex;flex-direction:column;gap:2px;background:#edf3f5}
.cmpGrid :deep(.cmpTrack i){min-height:4px;background:#71889a}
.cmpGrid :deep(.cmpTrack .changed){background:#007f77}
.cmpGrid :deep(.scoreRow small){grid-column:1/-1;text-align:right}
.slidev-layout.lecture .cmpTake{margin-top:12px;padding:6px 10px;border-left:3px solid #358c79;background:#eaf4f2;color:#195a58;font-size:16px;font-weight:700}
</style>
