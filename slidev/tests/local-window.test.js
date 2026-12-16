import assert from 'node:assert/strict'
import test from 'node:test'
import * as lesson from '../lesson/local-window.js'
import { convolutionInput, correlate, edgeKernel } from '../lesson/calculations.js'

test('moving the photo also moves a fixed-size scan window over the same source pixels', () => {
  const [left, right] = lesson.localPhotoWindows
  assert.ok(right.x > left.x)
  assert.equal(right.x - left.x, right.shift - left.shift)
  for (const { x, y, size, shift } of [left, right]) {
    assert.deepEqual([x - shift, y, size], [533, 168, 112])
  }
})

test('a changed input can meet a zero weight, a nonzero weight, or lie outside the window', () => {
  const changed = convolutionInput.map((row, index) => index === 0 ? [row[0], 7, ...row.slice(2)] : row)
  const before = correlate(convolutionInput, edgeKernel)
  const after = correlate(changed, edgeKernel)
  const cases = [[0, 0, 0, 0], [0, 1, 1, 5], [0, 2, null, 0], [1, 0, null, 0]]
  for (const [row, col, weight, delta] of cases) {
    const effect = lesson.pixelInfluence(edgeKernel, [row, col], [0, 1], 7 - 2)
    assert.deepEqual(effect, { weight, delta })
    assert.equal(effect.delta, after[row][col] - before[row][col])
  }
})
