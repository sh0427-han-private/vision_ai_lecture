import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const unit = (id, page) => read('units/' + id + '.md').split('lectureNumber: ' + page)[1].split('lectureNumber:')[0]

test('P01 begins in the photo album and P03 reveals a human annotation before the workflow', () => {
  assert.match(unit('A', 'P01'), /<OpeningExample\s+\/>/)
  assert.doesNotMatch(read('components/OpeningExample.vue'), /<AppleView/)
  assert.match(unit('A', 'P03'), /clicks: 2/)
  assert.match(unit('A', 'P03'), /<InspectionIntroduction\s+\/>/)
  const intro = read('components/InspectionIntroduction.vue')
  assert.match(intro, /<InspectionSteps v-if="workflow"/)
  assert.match(intro, /marked \? 'mark' : 'photo'/)
  assert.match(intro, /사람이 그린 원입니다/)
})

test('P04 reads exactly the supplied PNG, not a reduced apple or an external asset', () => {
  assert.match(unit('A', 'P04'), /clicks: 2/)
  assert.match(unit('A', 'P04'), /<ParkPixels/)
  const buffer = readFileSync(new URL('../figures/park-1280.png', import.meta.url))
  assert.deepEqual([buffer.readUInt32BE(16), buffer.readUInt32BE(20)], [1280, 853])
  assert.equal(createHash('sha256').update(buffer).digest('hex'), '8473b68d435a26e2b640a107fcf9b9428c39b15ec4524f051c305f05dca54975')
  assert.match(read('SOURCES.md'), /Paul Harrison/)
  assert.doesNotMatch(read('components/ImageEncoding.vue'), /8×12/)
})

test('native pixels in row-major order; corners need no invented or repeated neighbors', async () => {
  const { patchAt } = await import('../lesson/park.js')
  const bytes = Uint8Array.from({length: 4*6*5}, (_,i) => i)
  const patch = (x,y) => patchAt(bytes, 6, 5, x, y, 3, 3)
  assert.deepEqual(patch(2,3).map(p => p.rgb[0]), [52,56,60,76,80,84,100,104,108])
  assert.deepEqual(patch(2,3)[4], { x:2, y:3, rgb:[80,81,82] })
  assert.deepEqual(patch(0,0)[0].rgb, [0,1,2])
  assert.deepEqual(patch(5,4)[8].rgb, [116,117,118])
  assert.equal(new Set(patch(5,4).map(p => p.rgb[0])).size, 9)
})

test('P15 and P16 apply the same rule before/after simulated lighting change', async () => {
  assert.match(unit('B', 'P15'), /<BrownRule/)
  assert.match(unit('B', 'P16'), /<BrownRule compare/)
  const { isBrown, dimPixel } = await import('../lesson/brown.js')
  assert.equal(isBrown([88,58,32]), true)
  assert.deepEqual(dimPixel([88,58,32]), [42,28,15])
  assert.equal(isBrown([42,28,15]), false)
})

test('P20, P35 and P36 distinguish the toy example from a real multiclass output', () => {
  assert.match(unit('C', 'P20'), /<InspectionOverview/)
  assert.match(unit('D', 'P35'), /출하 판정/)
  assert.match(unit('D', 'P36'), /64×64/)
  assert.match(unit('D', 'P36'), /224×224/)
})
