import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8')

test('the same synthetic observation unit connects a fixed validation cutoff to new unknown operation', () => {
  assert.match(read('units/G.md'), /웨이퍼 검사 영역 100곳/)
  assert.match(read('components/ScoreExercise.vue'), /검사 영역.*0\.60/)
  assert.match(read('components/InspectionFlow.vue'), /<WaferInspectionGraphic/)
  assert.match(read('components/DriftCase.vue'), /아직 모릅니다|아직 모름/)
  assert.match(read('components/DriftCase.vue'), /알림 있음.*알림 없음/s)
  assert.match(read('components/GroupedRetest.vue'), /<WaferInspectionGraphic/)
  assert.match(read('units/H.md'), /처음 보는 웨이퍼/)
})

test('the diagram changes only the location example, not the previous or new IOU arithmetic', async () => {
  const { waferBoxes } = await import('../lesson/inspection-monitor.js')
  const { appleBoxes, overlap } = await import('../lesson/calculations.js')
  const before = overlap(appleBoxes.target, appleBoxes.prediction)
  const after = overlap(waferBoxes.target, waferBoxes.prediction)
  for (const key of ['intersection','union','iou']) assert.equal(after[key],before[key])
  const s = read('components/IouExample.vue')
  assert.match(s, /<WaferInspectionGraphic/)
  assert.match(s, /v-for="kind in \['intersection','union'\]"/)
  assert.match(s, /:data-iou-key="kind"/)
})

test('the annex never draws the masked answer before ordinary next or an explicit practice answer', () => {
  const page = read('components/ShoeLearningCheck.vue')
  assert.match(page, /v-if="result\?\.id==='masked'"/)
  assert.match(page, /data-learning-answer=/)
  assert.match(read('units/I.md'), /보충.*보충.*보충.*보충/s)
})
