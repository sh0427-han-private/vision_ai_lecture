<script setup>
import { ref } from 'vue'
import { maskedShoe } from '../lesson/representation-examples.js'

const revealed = ref(false)
</script>

<template>
  <div class="lecture-interaction patch-demo" @keydown.escape.stop.prevent="$event.target.blur()" @keydown.space.stop @touchstart.stop @touchend.stop>
    <div class="patch-workflow">
      <figure class="patch-input">
        <h2>{{ revealed ? '가리기 전 원본' : '입력 · 일부를 가린 그림' }}</h2>
        <LearningShoe :shoe="maskedShoe" :masked="!revealed" :outline-patch="revealed"/>
        <figcaption>{{ revealed ? '점선은 원래 가렸던 위치입니다.' : '이 칸을 보이지 않게 만듭니다.' }}</figcaption>
      </figure>
      <div class="patch-process">
        <svg viewBox="0 0 130 35" aria-hidden="true"><path d="M3 17.5h123m-13-10 13 10-13 10"/></svg>
        <b>숨긴 칸의 값을<br>맞히도록 학습</b>
      </div>
      <figure class="patch-target" aria-live="polite">
        <h2>정답 · 같은 위치의 원래 픽셀</h2>
        <div class="patch-crop" :data-target-revealed="String(revealed)">
          <LearningShoe :shoe="maskedShoe" patch v-if="revealed"/>
          <span v-else aria-label="정답 영역은 아직 공개하지 않았습니다">?</span>
        </div>
        <figcaption>외부에서 붙인 이름표가 필요 없습니다.</figcaption>
      </figure>
    </div>
    <div class="control-row patch-control">
      <button type="button" data-patch-toggle :aria-pressed="revealed" @click="revealed=!revealed">{{ revealed ? '다시 가리기' : '원래 픽셀 보기' }}</button>
      <p aria-live="polite">{{ revealed ? '왼쪽 점선 자리만 잘라 오른쪽에 표시했습니다.' : '정답을 열기 전에 가린 칸의 모양과 색을 예상해 보세요.' }}</p>
    </div>
  </div>
</template>

<style scoped>
.patch-demo { display:grid; gap:13px; }
.patch-workflow { display:grid; grid-template-columns:1.15fr 130px 1fr; gap:16px; align-items:stretch; }
.patch-workflow figure { display:grid; gap:5px; justify-items:center; align-content:start; text-align:center; padding:11px; border-top:2px solid #85acbb; background:#f4f8fb; }
.patch-workflow .patch-target { border-color:#69a092; background:#eef7f2; }
.patch-input .learn-shoe { max-width:269px; height:165px; border-radius:5px; }
.patch-crop { width:140px; height:129px; display:grid; place-items:center; border:2px dashed #ae873d; background:#fbf5e5; border-radius:5px; margin-block:18px; overflow:hidden; }
.patch-crop[data-target-revealed='true'] { border-style:solid; }
.patch-crop .learn-shoe { width:100%; height:100%; }
.patch-crop span { color:#795e30; font-size:40px; font-weight:730; }
.patch-process { display:grid; align-content:center; justify-items:center; gap:6px; text-align:center; color:#21645f; }
.patch-process svg { width:92px; fill:none; stroke:currentColor; stroke-width:4; stroke-linecap:round; stroke-linejoin:round; }
.patch-process b { font-size:17px; }
.patch-control button { min-width:125px; }
.patch-control p { color:var(--lecture-muted); font-size:15px; }
</style>
