<script setup>
import { useLectureStep } from '../lesson/useLectureStep.js'
import { computed, ref, watch } from 'vue'
import { convolutionInput, correlate, correlationBreakdown, crop, edgeKernel } from '../lesson/calculations.js'
import { pixelInfluence } from '../lesson/local-window.js'

const props = defineProps({ stage: String, title: String, number: String, concept: String })

const stages = { concept: '개념', worked: '풀이', practice: '실습' }
const position = ref([0, 0])
const originalPixel = convolutionInput[0][1]
const pixelValue = ref(originalPixel)
const input = computed(() => {
  const [firstRow, ...remaining] = convolutionInput
  const updatedRow = firstRow.slice()
  updatedRow[1] = pixelValue.value
  return [updatedRow, ...remaining]
})
const output = computed(() => correlate(input.value, edgeKernel))
const breakdown = computed(() => correlationBreakdown(crop(input.value, ...position.value, 3), edgeKernel))
const products = computed(() => breakdown.value.products)
const rowSums = computed(() => breakdown.value.rowSums)
const windowValues = crop(convolutionInput, 0, 0, 3)
const pixelChange = computed(() => pixelValue.value - originalPixel)
const effect = computed(() => pixelInfluence(edgeKernel, position.value, [0, 1], pixelChange.value))

function inWindow(row, column) {
  const [top, left] = position.value
  return row >= top && row < top + 3 && column >= left && column < left + 3
}

function selected(row, column) {
  return row === position.value[0] && column === position.value[1]
}

function select(row, column) {
  position.value = [row, column]
}

function nextOutput() {
  const [row, column] = position.value
  const width = output.value[0].length
  const index = (row * width + column + 1) % (output.value.length * width)
  select(Math.floor(index / width), index % width)
}

function reset() {
  pixelValue.value = originalPixel
  select(0, 0)
}

function mathNumber(value) {
  return String(value).replace('-', '−')
}

if (props.stage === 'practice') {
  watch(useLectureStep(2), step => {
    pixelValue.value = step ? 7 : originalPixel
    select(0, step === 2 ? 1 : 0)
  }, { immediate: true })
}
</script>

<template>
  <article class="convolution-sample" :class="{ 'in-course': number }" :data-stage="stage" :data-lecture-number="number" :data-concept="concept">
    <header>
      <p class="topic">특징 추출 · {{ stages[stage] }}</p>
      <h1>{{ title }}</h1>
      <p v-if="stage === 'concept'" class="lead">포장 문제에서 두 숫자에 가중치를 곱했죠. 이번에는 픽셀 아홉 개로 왼쪽과 오른쪽 중 어느 쪽이 더 밝은지 알아봅니다.</p>
      <p v-else-if="stage === 'worked'" class="lead">왜 −6이 나왔을까요? 파란 열은 1을 곱해 그대로 두고, 주황 열은 −1을 곱해 부호를 바꿉니다. 아홉 칸을 모두 더해 보세요.</p>
      <p v-else-if="pixelValue === 7 && selected(0, 1)" class="lead">같은 픽셀의 밝기를 2에서 7로 바꾸자 첫 출력은 −6 그대로이고, 둘째 출력은 12에서 17로 바뀝니다.</p>
      <p v-else-if="pixelValue === 7 && selected(0, 0)" class="lead">첫 창의 가중치는 이 자리에서 0입니다. 창을 한 칸 옮겨도 그대로일까요?</p>
      <p v-else class="lead">밝기를 2에서 7로 올리기 전에 예측해 보세요. 특징 맵 첫 행에서 어느 값이 달라질까요?</p>
    </header>

    <div v-if="stage === 'concept'" class="figure">
      <section class="panel">
        <h2>입력 · 가상 밝기 0~9</h2>
        <div class="pixel-diagram" role="img" aria-label="5×5에서 왼쪽 위 아홉 칸 선택. 왼쪽 열 1, 4, 7과 오른쪽 열 3, 6, 9를 비교합니다.">
          <i v-for="(value, i) in input.flat()" :key="i" :class="{ emphasized: inWindow(Math.floor(i / 5), i % 5) }"
            :style="{ background: 'hsl(210 12% ' + (12 + value * 9) + '%)', color: value < 4 ? 'white' : '#102338' }">{{ value }}</i>
        </div>
        <p>테두리 안의 3×3 영역을 봅니다.</p>
      </section>
      <span class="arrow" aria-hidden="true">→</span>
      <section class="panel">
        <h2>처리 · 가중치 표(커널)</h2>
        <div class="kernel-diagram" role="img" aria-label="각 행의 왼쪽은 더하고, 가운데는 무시하고, 오른쪽은 뺍니다.">
          <i v-for="(w, i) in edgeKernel.flat()" :key="i">{{ w > 0 ? '+' : '' }}{{ mathNumber(w) }}</i>
        </div>
        <p>왼쪽 합 12에서 오른쪽 합 18을 뺍니다.</p>
      </section>
      <span class="arrow" aria-hidden="true">→</span>
      <section class="panel">
        <h2>출력 · 특징 맵의 첫 칸</h2>
        <div class="output-diagram" role="img" :aria-label="'왼쪽 위 출력은 ' + output[0][0]">
          <i v-for="index in 9" :key="index" :class="{ emphasized: index === 1 }">{{ index === 1 ? mathNumber(output[0][0]) : '' }}</i>
        </div>
        <p>결과가 음수이므로 오른쪽이 더 밝습니다.</p>
      </section>
    </div>

    <div v-else class="example">
      <label v-if="stage === 'practice'" class="pixel-control">
        <strong>픽셀 밝기 · 1행 2열</strong>
        <input v-model.number="pixelValue" type="range" min="0" max="9" step="1" @keydown.stop>
        <span>{{ pixelValue }}</span>
      </label>
      <div class="figure">
        <section class="panel">
          <h2>{{ stage === 'worked' ? '선택한 입력 창 · 3×3' : '입력 · 5×5' }}</h2>
          <MatrixGrid v-if="stage === 'worked'" :values="windowValues" label="선택한 입력 창" />
          <MatrixGrid v-else :values="input" :highlight="inWindow" label="입력 행렬" />
        </section>
        <span class="arrow" aria-hidden="true">{{ stage === 'worked' ? '×' : '→' }}</span>
        <section class="panel">
          <h2>커널 · 3×3</h2>
          <MatrixGrid :values="edgeKernel" label="커널 가중치" />
        </section>
        <span class="arrow" aria-hidden="true">→</span>
        <section class="panel">
          <h2>{{ stage === 'worked' ? '위치별 곱 · 3×3' : '특징 맵 · 3×3' }}</h2>
          <MatrixGrid v-if="stage === 'worked'" :values="products" label="아홉 곱셈의 결과" />
          <MatrixGrid v-else :values="output" :highlight="selected" label="특징 맵" interactive @select="select" />
        </section>
      </div>
      <div class="calculation" aria-live="polite">
        <div>
          <strong v-if="stage === 'worked'">행별 합을 더한 값</strong>
          <strong v-else>{{ position[0] + 1 }}행 {{ position[1] + 1 }}열의 반응</strong>
          <span v-if="stage === 'practice'" class="input-range">입력 {{ position[0] + 1 }}–{{ position[0] + 3 }}행 · {{ position[1] + 1 }}–{{ position[1] + 3 }}열</span>
          <math :aria-label="`${rowSums.join(' 더하기 ')}는 ${breakdown.value}`">
            <mrow>
              <template v-for="(value, index) in rowSums" :key="index">
                <mo v-if="index > 0">+</mo><mo>(</mo><mn>{{ mathNumber(value) }}</mn><mo>)</mo>
              </template>
              <mo>=</mo><mn>{{ mathNumber(breakdown.value) }}</mn>
            </mrow>
          </math>
        </div>
        <div v-if="stage === 'practice'" class="scan-controls" @keydown.stop>
          <button type="button" @click="nextOutput">다음 출력 칸</button>
          <button type="button" @click="reset">초기화</button>
        </div>
      </div>
      <p v-if="stage === 'practice'" class="pixel-effect" :data-pixel-weight="effect.weight ?? 'outside'" :data-response-change="effect.delta" aria-live="polite">
        <template v-if="effect.weight === null">바꾼 픽셀이 이 창 밖에 있어 반응이 그대로입니다.</template>
        <template v-else>이 창에서 바꾼 픽셀의 가중치는 {{ mathNumber(effect.weight) }}입니다. 반응 변화: {{ mathNumber(pixelChange) }} × {{ mathNumber(effect.weight) }} = {{ mathNumber(effect.delta) }}</template>
      </p>
    </div>

    <footer>
      <p class="lecture-takeaway" v-if="stage === 'concept'">같은 커널을 옮겨 적용하면 위치마다 얻은 반응이 특징 맵을 이룹니다.</p>
      <p class="lecture-takeaway" v-else-if="stage === 'worked'">첫 행은 1 + 0 − 3 = −2입니다. 가운데 열은 0을 곱하므로 이 열의 밝기가 달라져도 결과는 같습니다. 편향은 0입니다.</p>
      <p class="lecture-takeaway" v-else>출력 칸을 바꾸면 같은 커널이 이동합니다. 바꾼 픽셀을 읽지 않는 창은 영향을 받지 않습니다.</p>
      <LectureFolio v-if="number" :number="number" />
    </footer>
  </article>
</template>

<style scoped>
.convolution-sample {
  --navy: #142a47;
  --blue: #15599c;
  --teal: #145d62;
  --border: #c8d9ee;
  display: flex;
  flex-direction: column;
  gap: 27px;
  height: 100%;
  padding: 54px 66px 30px;
  background: #fff;
  color: var(--navy);
  font-family: 'Lecture Pretendard', sans-serif;
  font-size: 25px;
  line-height: 1.4;
}

.convolution-sample.in-course { width: 1440px; height: 810px; zoom: .6666666667; }

.convolution-sample[data-stage] :deep(*) { letter-spacing: -1pt; }
.convolution-sample .topic { margin: 0 0 8px; color: var(--blue); font-size: 19px; font-weight: 700; }
.convolution-sample h1 { margin: 0; color: var(--navy); font-size: 49px; font-weight: 700; line-height: 1.13; }
.convolution-sample .lead { margin: 14px 0 0; color: #334963; font-size: 24px; line-height: 1.38; opacity: 1; }

.figure {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 45px minmax(0, 1fr) 45px minmax(0, 1fr);
  align-items: stretch;
  gap: 12px;
}

[data-stage='concept'] .figure { flex: 1; max-height: 433px; }
.example { display: flex; flex-direction: column; gap: 14px; }
[data-stage='practice'] .example { gap: 7px; }
.arrow { align-self: center; text-align: center; color: var(--blue); font-size: 42px; }

.pixel-control {
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 55px;
  padding: 7px 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: #f5f9fe;
  font-size: 22px;
}

.pixel-control input { width: 260px; accent-color: var(--blue); cursor: pointer; }
.pixel-control span { min-width: 2ch; color: var(--blue); font-weight: 700; }

.panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 22px 16px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: #f5f9fe;
  text-align: center;
}

.example .panel { justify-content: flex-start; }
[data-stage='practice'] .panel { padding: 12px 14px; gap: 11px; }
.convolution-sample .panel h2 { margin: 0; color: var(--navy); font-size: 22px; font-weight: 700; }
.convolution-sample .panel p { margin: 0; color: #334963; font-size: 21px; }

.pixel-diagram, .kernel-diagram, .output-diagram {
  display: grid;
  grid-template-columns: repeat(3, 47px);
  grid-auto-rows: 47px;
  gap: 5px;
  min-height: 200px;
  align-content: center;
}

.pixel-diagram { grid-template-columns: repeat(5, 36px); grid-auto-rows: 36px; }
.pixel-diagram { position: relative; }
.pixel-diagram::after {
  content: "";
  position: absolute;
  inset: -3px auto auto -3px;
  width: 124px;
  height: 124px;
  box-sizing: border-box;
  border: 4px solid #137369;
  box-shadow: 0 0 0 2px white;
}
.pixel-diagram i, .kernel-diagram i, .output-diagram i {
  display: grid;
  place-items: center;
  border: 1px solid #adbfda;
  border-radius: 4px;
  background: #e6eef9;
  font: 700 23px 'Lecture Pretendard', sans-serif;
}
.pixel-diagram i:not(.emphasized) { border-color: #fff; }
.kernel-diagram i:nth-child(3n+1), [data-stage='worked'] :deep(.matrix-cell:first-child) { color:#174f8b; background:#daeafa; }
.kernel-diagram i:nth-child(3n), [data-stage='worked'] :deep(.matrix-cell:last-child) { color:#843f12; background:#ffe5cf; }
.output-diagram .emphasized { border: 2px solid #217b81; background: #c8e6e7; }

.convolution-sample :deep(.matrix) { width: max-content; gap: 5px; }
.convolution-sample :deep(.matrix-row) { gap: 5px; }
.convolution-sample :deep(.matrix-cell) {
  width: 48px;
  height: 44px;
  min-width: 0;
  min-height: 0;
  border: 1px solid #adbfda;
  border-radius: 4px;
  background: #fff;
  color: var(--navy);
  font-family: inherit !important;
  font-size: 22px !important;
}

.convolution-sample :deep(.matrix-cell.selected) { border: 2px solid #287586; background: #c8e6e7; color: #11444f; font-weight: 700; }
.convolution-sample :deep(button.matrix-cell) { cursor: pointer; }
.convolution-sample :deep(button.matrix-cell:not(.selected):hover) { background: #e0edfa; }
.convolution-sample :deep(button:focus-visible) { outline: 3px solid #15599c; outline-offset: 2px; }

.calculation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-height: 72px;
  padding: 10px 22px;
  border-left: 4px solid var(--blue);
  background: #eef5fd;
}

.calculation div { display: flex; align-items: center; gap: 22px; }
.example .pixel-effect { color: var(--teal); font-size: 20px; font-weight: 650; }
.calculation .scan-controls { gap: 8px; white-space: nowrap; }
.calculation strong { font-size: 22px; }
.input-range { color: #334963; font-size: 20px; }
.calculation math { color: var(--navy); font-family: 'Lecture STIX Two Math', math; font-size: 29px; }
.calculation button {
  padding: 6px 14px;
  border: 1px solid #7c9dc1;
  border-radius: 6px;
  background: #fff;
  color: var(--blue);
  font: inherit;
  font-size: 19px;
  cursor: pointer;
}

.convolution-sample footer { display: flex; justify-content: space-between; gap: 24px; margin-top: auto; padding-top: 11px; border-top: 1px solid #bddbdc; color: var(--teal); }
.convolution-sample footer p { margin: 0; color: inherit; font-size: 20px; font-weight: 700; }
.convolution-sample footer span { color: #334963; font-size: 19px; }
</style>
