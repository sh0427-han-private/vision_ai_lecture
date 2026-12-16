import assert from 'node:assert/strict'
import test from 'node:test'
import { lossSnapshots, studySplit, featureSamples, heldOutGroups } from '../lesson/teaching-visual-values.js'

test('loss area and prediction positions use the same regression before and after one update', () => {
  assert.deepEqual(lossSnapshots.map(({ weight, prediction, gap, loss }) => [weight, prediction, gap, loss]),
    [[0.5, 1, 3, 9], [1.7, 3.4, 0.6, 0.36]])
})

test('100 illustrated tiles represent 1000 pictures and grouped retest uses disjoint apples', () => {
  assert.deepEqual(studySplit.map(({ tiles, samples }) => [tiles, samples]), [[70, 700], [15, 150], [15, 150]])
  assert.deepEqual(Object.values(heldOutGroups), [['A1', 'A2', 'B1', 'B2'], ['C1', 'C2'], ['D1', 'D2']])
})

test('unlabelled groups are based on feature distance, not supervised labels', () => {
  assert.deepEqual(featureSamples.map(({ value, defective, cluster }) => [value, defective, cluster]), [
    [1, false, 'A'], [2, false, 'A'], [8, false, 'B'], [9, true, 'B'],
  ])
})
