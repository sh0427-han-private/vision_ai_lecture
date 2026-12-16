import test from 'node:test'
import assert from 'node:assert/strict'
import { operatingPoints, selectPoint } from '../lesson/alert-policy.js'

test('reviewers see all alerts, not just false alarms, on the same validation day', () => {
  assert.deepEqual(operatingPoints.map(({ value, alerts, fn }) => [value, alerts, fn]), [
    [0.3, 50, 0], [0.5, 22, 2], [0.7, 13, 9],
  ])
})

test('the classroom policy minimizes misses among thresholds within daily capacity', () => {
  assert.equal(selectPoint().value, 0.5)
  assert.equal(selectPoint(22).value, 0.5)
  assert.equal(selectPoint(21).value, 0.7)
  assert.equal(selectPoint(50).value, 0.3)
  assert.equal(selectPoint(12), undefined)
})
