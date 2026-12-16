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
  const { maskedShoe, shoePatch } = await import('../lesson/representation-examples.js')
  assert.equal(maskedShoe, 'A')
  assert.deepEqual(shoePatch, { x: 66, y: 48, width: 34, height: 28 })
  const demo = source('components/MaskedPatchDemo.vue')
  assert.match(demo, /<LearningShoe :shoe="maskedShoe" :masked="!revealed"/)
  assert.match(demo, /<LearningShoe :shoe="maskedShoe" patch/)
  const art = source('components/LearningShoe.vue')
  assert.match(art, /patch \? patchViewBox : '0 0 160 100'/)
  assert.match(art, /v-if="masked" v-bind="shoePatch"/)
})
