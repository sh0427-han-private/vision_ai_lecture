import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('same four illustrated shoes, different meaningful dimensions and nearest neighbors', async () => {
  const { shoeExamples, rankNeighbors } = await import('../lesson/representation-examples.js')
  assert.deepEqual(shoeExamples.map(shoe => shoe.id), ['A', 'B', 'C', 'D'])
  assert.deepEqual(rankNeighbors('A', 'shape').map(({ id, distance }) => [id, distance]), [
    ['B', 1], ['D', Math.sqrt(5)], ['C', Math.sqrt(61)],
  ])
  assert.deepEqual(rankNeighbors('A', 'color').map(({ id, distance }) => [id, distance]), [
    ['C', 1], ['B', Math.sqrt(50)], ['D', Math.sqrt(74)],
  ])
  assert.deepEqual(rankNeighbors('B', 'shape').map(({ id }) => id), ['A', 'D', 'C'])
  assert.deepEqual(rankNeighbors('B', 'color').map(({ id }) => id), ['D', 'C', 'A'])
  for (const shoe of shoeExamples)
    for (const feature of ['shape', 'color'])
      assert.equal(rankNeighbors(shoe.id, feature).some(item => item.id === shoe.id), false)
})

test('mask and teaching target use the identical image and absolute patch bounds', async () => {
  const { maskedShoe, shoePatch, shoePatchLaces } = await import('../lesson/representation-examples.js')
  assert.equal(maskedShoe, 'A')
  assert.deepEqual(shoePatch, { x: 66, y: 48, width: 34, height: 28 })
  const demo = source('components/MaskedPatchDemo.vue')
  assert.notEqual(shoePatchLaces.proposal, shoePatchLaces.original)
  assert.match(demo, /<LearningShoe :shoe="maskedShoe" masked/)
  assert.match(demo, /<LearningShoe :shoe="maskedShoe" patch proposal/)
  assert.match(demo, /<LearningShoe :shoe="maskedShoe" patch/)
  const art = source('components/LearningShoe.vue')
  assert.match(art, /patch \? patchViewBox : '0 0 160 100'/)
  assert.match(art, /v-if="masked" v-bind="shoePatch"/)
  assert.match(art, /proposal \? shoePatchLaces.proposal : shoePatchLaces.original/)
})

test('numeric features and search are visibly distinguished from training signals', () => {
  const slides = source('units/I.md')
  const similarity = source('components/ShoeSimilarityLesson.vue')
  assert.match(similarity, /임베딩[^<]*는[^<]*숫자/)
  assert.match(slides, /픽셀 사이 거리나 정확도가 아닙니다/)
  const check = source('components/ShoeLearningCheck.vue')
  assert.match(check, /이미 만든 특징으로 검색/)
  assert.match(check, /가중치를 바꾸지 않습니다/)
  assert.match(check, /원래 픽셀을 정답으로/)
})
