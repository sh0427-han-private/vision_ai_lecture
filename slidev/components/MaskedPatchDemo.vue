<script setup>
import { ref } from 'vue'
import { maskedShoe } from '../lesson/representation-examples.js'

const revealed = ref(false)
</script>

<template>
  <div class="lecture-interaction patch-demo" @keydown.escape.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <div class="patch-workflow">
      <figure class="patch-input">
        <h2>① 입력 · 일부를 가린 그림</h2>
        <div class="patch-media">
          <LearningShoe :shoe="maskedShoe" masked/>
        </div>
        <figcaption>모델이 본다고 가정한 그림입니다.</figcaption>
      </figure>
      <figure class="patch-proposal">
        <h2>② 모델이 낼 수 있는 예측</h2>
        <div class="patch-media">
          <div class="patch-crop proposal-crop">
            <LearningShoe :shoe="maskedShoe" patch proposal/>
          </div>
        </div>
        <figcaption>가린 칸을 추측한 그림을 직접 만들었습니다.</figcaption>
      </figure>
      <figure class="patch-target">
        <h2>③ 정답 · 같은 자리의 원래 픽셀</h2>
        <div class="patch-media">
          <div class="patch-crop target-crop" :data-target-revealed="String(revealed)">
            <LearningShoe :shoe="maskedShoe" patch v-if="revealed"/>
            <span v-else aria-label="아직 공개하지 않은 원본 정답">?</span>
          </div>
        </div>
        <figcaption>원본에서 가져옵니다. 이름표는 필요 없습니다.</figcaption>
      </figure>
    </div>
    <div class="control-row patch-control">
      <button type="button" data-patch-toggle :aria-pressed="revealed" @click="revealed=!revealed">{{ revealed ? '원래 픽셀 숨기기' : '원래 픽셀 보기' }}</button>
      <p aria-live="polite">{{ revealed ? '끈의 개수와 방향이 다릅니다. 학습은 예측과 원래 픽셀의 차이를 줄이는 일입니다.' : '예측 그림과 원래 픽셀은 같을까요? 정답을 열어 보세요.' }}</p>
    </div>
  </div>
</template>

<style scoped>
.patch-demo { display:grid; gap:13px; }
.patch-workflow { display:grid; grid-template-columns:1.1fr 1fr 1fr; gap:14px; align-items:stretch; }
.patch-workflow figure { min-width:0; display:grid; gap:7px; justify-items:center; align-content:start; text-align:center; padding:11px; border-top:3px solid #85acbb; background:#f4f8fb; }
.patch-workflow .patch-proposal { border-color:#b88748; background:#fbf5ed; }
.patch-workflow .patch-target { border-color:#69a092; background:#eef7f2; }
.patch-media { width:100%; height:153px; display:grid; place-items:center; }
.patch-input .learn-shoe { width:min(100%,275px); height:auto; border-radius:5px; }
.patch-crop { width:145px; aspect-ratio:34 / 28; display:grid; place-items:center; border:2px solid #b88748; background:#f8f5e8; border-radius:5px; overflow:hidden; }
.target-crop { border-color:#79a998; background:#e7f2eb; }
.target-crop[data-target-revealed='false'] { border-style:dashed; }
.patch-crop .learn-shoe { width:100%; height:100%; }
.patch-crop span { color:#346756; font-size:40px; font-weight:730; }
.patch-control button { min-width:130px; }
.patch-control p { color:var(--lecture-muted); font-size:15px; }
</style>
