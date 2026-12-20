<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import photo from '../figures/cnn-apple/photo.png?url'
import input from '../figures/cnn-apple/input.png?url'
const props=defineProps({scene:{type:Number,required:true}})
const root=ref(null)
let controller, cancelled=false
onMounted(async()=>{
  const [{mountAppleWalk},{default:model}]=await Promise.all([
    import('../lesson/cnn-apple-renderer.js'),import('../figures/cnn-apple/model.json?raw')
  ])
  if(cancelled)return
  controller=mountAppleWalk(root.value,model)
  controller.show(props.scene)
})
watch(()=>props.scene,n=>controller?.show(n),{flush:'post'})
onBeforeUnmount(()=>{cancelled=true;controller?.dispose()})
</script>
<template>
<article class="lecture-slide cnn-walk" data-lecture-number="P34" data-concept="pool" ref="root" :data-cnn-scene="scene">
  <header class="cnn-head"><h1>Convolutional Neural Network (CNN)</h1><span>설명용 모델 · 직접 정한 가중치</span></header>
  <div class="cnn-visual">
    <h2 data-part="title" class="sr-only"></h2>
    <canvas data-part="scan" role="img" aria-label="사과 사진 한 장" data-state="idle"></canvas>
    <img data-part="photo" hidden :src="photo" alt=""><img data-part="apple" hidden :src="input" alt="">
<section data-part="comparison" aria-label="같은 사과, 부분 수정 전후 비교" hidden>
 <div class="cmpWrap">
 <h2 data-part="cmpQ">사과 한쪽만 어두워지면, 답도 바뀔까요?</h2>
 <div class="cmpGrid">
  <article><h3><span>01</span> 바꾼 건 한 조각</h3>
   <div class="cmpPhotos"><figure><div class="cpTile"><canvas data-part="cmpOrig" width="32" height="32" role="img" aria-label="원래 사과와 가운데 6×6칸 위치"></canvas><i></i></div><figcaption>원본</figcaption></figure><figure><div class="cpTile"><canvas data-part="cmpMod" width="32" height="32" role="img" aria-label="가운데 6×6칸만 어두워진 같은 사과"></canvas><i></i></div><figcaption>부분 수정</figcaption></figure></div>
   <p>32×32 입력의 가운데 <b>6×6칸</b>만 RGB 값을 원래의 40%로 줄였어요. 나머지 픽셀과 모델은 그대로예요.</p></article>
  <article><h3><span>02</span> 어디서 먼저 달라질까?</h3><div data-part="cmpMaps"></div><p data-part="cmpLegend"></p><small data-part="cmpScale"></small>
   <p>첫 합성곱의 ReLU 전 <b>변화량(수정 − 원본)</b>이에요. 3×3 필터가 바뀐 조각에 걸친 위치만 달라져요. 테두리는 그 8×8 범위예요.</p><small data-part="cmpReadout"></small></article>
  <article><h3><span>03</span> 마지막 세 점수</h3><div class="scoreKey"><i></i> 원본 &nbsp; <i></i> 부분 수정 · Softmax</div><div data-part="cmpScores"></div><small>세로로 짝지은 막대는 같은 0–100% 눈금입니다. %p는 반올림 전 두 비율의 차이예요.</small></article>
 </div><p class="cmpTake" data-part="cmpTake"></p></div>
</section>
  </div>
  <p class="cnn-caption" data-part="caption" aria-live="polite"></p>
  <footer class="lecture-footer"><span class="lecture-takeaway"><template v-if="scene===0 || scene===2">사진: Amanda Mills / CDC · <a href="https://wwwn.cdc.gov/phil/Details.aspx?pid=13652" target="_blank" rel="noopener">CDC 무료 공개 이미지(PHIL 13652)</a></template></span><LectureFolio number="P34"/></footer>
</article>
</template>
<style scoped>
.cnn-walk{padding:19px 22px 10px;gap:4px}
.cnn-head{display:flex;align-items:baseline;justify-content:space-between;gap:1rem}
.slidev-layout.lecture .cnn-head h1{font-size:25px}
.cnn-head span{font-size:13px;font-weight:650;color:var(--lecture-muted)}
.cnn-visual{position:relative;flex:1;min-height:0;display:grid}
canvas[data-part=scan]{width:100%;height:100%;position:absolute;inset:0;display:block}
[data-part][hidden]{display:none!important}
.slidev-layout.lecture .cnn-caption{min-height:1.4em;font-size:13px;line-height:1.3;color:var(--lecture-muted)}
.cnn-walk .lecture-footer{padding-top:3px}
.cnn-visual [data-part=comparison]{position:absolute;inset:0;display:grid;align-content:center}
.cmpWrap{width:100%;color:var(--lecture-ink)}
.slidev-layout.lecture [data-part=cmpQ]{font-size:25px;margin:0 0 14px}
.cmpGrid{display:grid;grid-template-columns:1fr 1.1fr 1fr;gap:14px}
.cmpGrid article{min-width:0;border-top:3px solid #6c99ac;background:var(--lecture-surface);padding:10px}
.cmpGrid h3{font-size:17px;font-weight:720;line-height:1.22;margin:0 0 10px}
.cmpGrid h3 span{font-size:13px;color:var(--lecture-blue);margin-right:3px}
.slidev-layout.lecture .cmpGrid p{font-size:13px;line-height:1.34;margin:6px 0}
.cmpGrid small{display:block;font-size:11px;line-height:1.3;color:#466174}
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
.cmpGrid :deep(.scoreRow strong),.cmpGrid :deep(.vals){font-size:13px}
.cmpGrid :deep(.vals){text-align:right;white-space:nowrap}
.cmpGrid :deep(.vals b){color:#096c64}
.cmpGrid :deep(.cmpTrack){grid-column:1/-1;display:flex;flex-direction:column;gap:2px;background:#edf3f5}
.cmpGrid :deep(.cmpTrack i){min-height:4px;background:#71889a}
.cmpGrid :deep(.cmpTrack .changed){background:#007f77}
.cmpGrid :deep(.scoreRow small){grid-column:1/-1;text-align:right}
.slidev-layout.lecture .cmpTake{margin-top:12px;padding:6px 10px;border-left:3px solid #358c79;background:#eaf4f2;color:#195a58;font-size:16px;font-weight:700}
</style>
