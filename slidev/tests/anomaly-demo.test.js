import test from 'node:test'
import assert from 'node:assert/strict'
import { anomalyResults, normalReference, pixelGray } from '../lesson/anomaly-demo.js'

test('the same normal reference flags both a dent and a normal reflection', () => {
  assert.equal(normalReference, 120)
  assert.deepEqual(anomalyResults(30).map(({id, gray, difference, defective, candidate}) => [id, gray, difference, defective, candidate]), [
    ['normal', 124, 4, false, false],
    ['dent', 68, 52, true, true],
    ['reflection', 174, 54, false, true],
  ])
})

test('raising the cutoff loses the dent before the reflection, and includes equality', () => {
  for (const [cutoff, expected] of [[52, ['dent', 'reflection']], [53, ['reflection']], [54, ['reflection']], [55, []]]) {
    assert.deepEqual(anomalyResults(cutoff).filter(({candidate}) => candidate).map(({id}) => id), expected)
  }
})

test('rendered sample chips use the precise gray value that is compared', () => {
  assert.deepEqual([120, 124, 68, 174].map(pixelGray), ['rgb(120, 120, 120)', 'rgb(124, 124, 124)', 'rgb(68, 68, 68)', 'rgb(174, 174, 174)'])
})
