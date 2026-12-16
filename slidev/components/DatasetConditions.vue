<script setup>
import { captureExamples } from '../lesson/capture-examples.js'
</script>

<template>
  <figure class="dataset-conditions" data-capture-grid>
    <table>
      <thead>
        <tr><th scope="col">검사 정답</th><th v-for="{ condition } in captureExamples[0].samples" :key="condition" scope="col">{{ condition }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="{ apple, label, samples } in captureExamples" :key="apple" :data-capture-apple="apple">
          <th scope="row">{{ label }}</th>
          <td v-for="sample in samples" :key="sample.condition" :data-capture-light="sample.condition">
            <AppleView crop="120 0 720 640" :normal="apple === 'normal'" :mode="apple === 'defective' ? 'mark' : 'photo'" :filter="sample.effect"/>
          </td>
        </tr>
      </tbody>
    </table>
    <figcaption>오른쪽은 같은 사진의 화면 밝기만 0.48배로 낮춘 예입니다. 별도 촬영이 아닙니다.</figcaption>
  </figure>
</template>

<style scoped>
.dataset-conditions table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 7px 6px; text-align: center; }
.dataset-conditions th { text-align: center; font-size: 17px; color: var(--lecture-accent); font-weight: 730; }
.dataset-conditions tr > :first-child { width: 15%; }
.dataset-conditions tbody th { background: var(--lecture-surface); border-left: 2px solid #95b5c6; }
.dataset-conditions td { padding: 0; background: #edf0f1; border-radius: 3px; overflow: hidden; }
.dataset-conditions td .apple-view { height: 106px; width: 100%; }
</style>
