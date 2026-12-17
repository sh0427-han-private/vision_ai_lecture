import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { overlap } from '../lesson/calculations.js'
import { waferBoxes } from '../lesson/inspection-monitor.js'
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('RGB picture and three planes use the same source raster and declared shape', () => {
  const t = read('components/ImageEncoding.vue')
  assert.match(t, /data-input-shape="128×192×3"/)
  assert.match(t, /const source = canvas.toDataURL/)
  assert.match(t, /:src="sourcePhoto"/)
  assert.match(t, /in channels"/)
})

test('one canonical truth box and one explicit schematic of pixel area', async () => {
  const t = read('components/AppleView.vue')
  assert.match(t, /v-bind="appleBoxes.target"/)
  const { areaPatch } = await import('../lesson/label-area.js')
  assert.equal(areaPatch.length, 49)
  assert.equal(areaPatch.filter(p => p.box).length, 25)
  assert.equal(areaPatch.filter(p => p.defect).length, 13)
  assert.ok(areaPatch.every(p => !p.defect || p.box))
  assert.match(read('components/TaskExamples.vue'), /<LabelArea /)
})

test('evaluation preserves the illustrative location arithmetic and distinguishes union from intersection', () => {
  const t = read('components/IouExample.vue')
  assert.match(t, /data-iou-area="union"/)
  assert.match(t, /data-iou-area="intersection"/)
  assert.match(t, /v-bind="target"/)
  const value = overlap(waferBoxes.target,waferBoxes.prediction)
  assert.equal(value.intersection, 2340)
  assert.equal(value.union, 5290)
  assert.equal(value.union, waferBoxes.target.width*waferBoxes.target.height + waferBoxes.prediction.width*waferBoxes.prediction.height - value.intersection)
})

test('intro illustrates capture and the applied finale distinguishes learning from use', () => {
  const intro = read('components/InspectionSteps.vue')
  assert.match(intro, /data-capture-setup/)
  const outro = read('components/InspectionFlow.vue')
  for (const stage of ['training', 'inference', 'monitoring']) assert.match(outro, new RegExp('data-stage="'+stage+'"'))
  assert.match(read('components/DriftCase.vue'), /data-unlabeled/)
  assert.match(read('units/H.md'), /<DriftCase/)
})

test('monitoring illustration uses the prior validation point without labeling operational misses', async () => {
  const { exampleMonitoring, exampleThreshold } = await import('../lesson/inspection-monitor.js')
  assert.equal(exampleThreshold.value, .5)
  assert.equal(exampleMonitoring.validation.alerts, 22)
  assert.equal(exampleMonitoring.validation.total, 100)
  assert.equal(exampleMonitoring.operation.alerts,31)
  assert.equal(exampleMonitoring.operation.total,100)
  assert.equal(exampleMonitoring.operation.fn,undefined)
})

test('the grayscale preview and sampled grid use the same luminance raster', () => {
  const t = read('components/PixelLab.vue')
  assert.match(t, /data-gray-raster/)
  assert.doesNotMatch(t, /grayscale\(1\)/)
  assert.match(t, /luminance.value.slice/)
  assert.match(t, /luminance.value.forEach/)
})
