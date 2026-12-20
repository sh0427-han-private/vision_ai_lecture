import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('P46 discloses the comparison, answers, equal-distance images and data lesson by advancing', () => {
  const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  const section = read('units/F.md').split('lectureNumber: P46')[1].split('lectureNumber: P47')[0]
  assert.match(section, /clicks: 4/)
  assert.match(section, /cs231n.github.io\/classification\//)
  const lesson = read('components/AnomalyLesson.vue')
  assert.match(section, /<LessonSteps :at="4" v-slot="{ step }">/)
  assert.match(section, /<AnomalyLesson :step="step"/)
  assert.match(lesson, /toRef\(props, 'step'\)/)
  assert.match(lesson, /<PixelDistance v-else-if="step === 3"/)
  assert.match(lesson, /<InspectionData v-else-if="step === 4"/)
  assert.doesNotMatch(lesson, /anomaly-modes|@keydown\.stop/)
})

test('P46 lighting, shift and a broken ring: equal L2 from the actual pixels, different locations', async () => {
  const { ringExamples, size } = await import('../lesson/pixel-distance.js')
  assert.equal(size, 16)
  const [reference, lighting, shift, broken] = ringExamples
  for (const item of ringExamples) {
    assert.equal(item.pixels.length, 256)
    assert.ok(item.pixels.every(x => Number.isInteger(x) && x >= 0 && x <= 255))
  }
  const base = reference.pixels
  for (let i = 0; i < base.length; i++) {
    assert.equal(lighting.pixels[i] - base[i], 45)
    assert.equal(shift.pixels[i], base[i % 16 ? i - 1 : i])
    assert.ok(broken.pixels[i] <= base[i])
  }
  for (const example of [lighting, shift, broken]) {
    const delta = example.pixels.map((p, i) => p - base[i])
    assert.equal(delta.reduce((sum, d) => sum + d * d, 0), 720 ** 2)
    assert.equal(example.l2, 720)
    assert.equal(example.count, example === lighting ? 256 : 36)
    assert.equal(example.magnitude, example === lighting ? 45 : 120)
    assert.deepEqual([...new Set(delta.filter(Boolean).map(Math.abs))], [example.magnitude])
    assert.deepEqual(example.changed, delta.map(Boolean))
  }
  assert.notDeepEqual(shift.changed, broken.changed)
})
