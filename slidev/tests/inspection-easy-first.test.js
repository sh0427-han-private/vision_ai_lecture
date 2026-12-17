import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const slide = (id) => read('units/B.md').split('lectureNumber: ' + id)[1].split('lectureNumber:')[0]

test('P14 starts from all three questions without changing its four advance reveals', () => {
  const task = read('components/TaskExamples.vue')
  for (const text of ['상태를?', '위치를?', '어느 칸까지?']) assert.ok(task.includes(text), text)
  assert.match(task, /data-task-question[\s\S]*option\.mode/)
  assert.match(slide('P14'), /clicks: 4/)
})

test('P15 and P16 show the number of passed checks using the same rule', async () => {
  const {dimPixel, countChecks, isBrown} = await import('../lesson/brown.js')
  const spot = [88, 58, 32]
  assert.equal(countChecks(spot), 3)
  assert.deepEqual(dimPixel(spot), [42, 28, 15])
  assert.equal(countChecks(dimPixel(spot)), 1)
  assert.equal(isBrown(dimPixel(spot)), false)
  assert.match(read('components/BrownRule.vue'), /data-rule-checks/)
})

test('P18 compares its old box against exactly the mask and reserves the subtract cue', () => {
  const model = read('components/LabelArea.vue')
  assert.match(model, /mode==='mask'[\s\S]+data-label-reference-box/)
  assert.match(model, /stroke-dasharray="5 3"/)
  assert.match(slide('P18'), /clicks: 2/)
  assert.match(slide('P18'), /25칸.*13칸.*기다.*12칸/s)
})
