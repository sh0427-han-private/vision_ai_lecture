import assert from 'node:assert/strict'
import test from 'node:test'
import * as examples from '../lesson/video-ocr.js'

test('a tracker can overcount two carts even though all visible boxes are unchanged', () => {
  const observations = examples.trackingSample('frames')
  const linked = examples.trackingSample('stable')
  const error = examples.trackingSample('switch')
  assert.deepEqual(observations.frames.map(frame => frame.carts.map(cart => cart.letter)), [['A', 'B'], ['B'], ['B', 'A']])
  assert.ok(observations.frames[0].carts[0].x < observations.frames[0].carts[1].x)
  assert.ok(observations.frames[2].carts[0].x < observations.frames[2].carts[1].x)
  const boxes = frames => frames.map(frame => frame.carts.map(({ letter, x, y }) => [letter, x, y]))
  assert.deepEqual(boxes(linked.frames), boxes(error.frames))
  assert.deepEqual(linked.frames.map(frame => frame.carts.map(cart => cart.trackId)), [[1, 2], [2], [2, 1]])
  assert.deepEqual(error.frames.map(frame => frame.carts.map(cart => cart.trackId)), [[1, 2], [2], [2, 3]])
  assert.deepEqual([linked.uniqueIds, error.uniqueIds], [[1, 2], [1, 2, 3]])
})

test('OCR preserves the digit 0 and punctuation, whereas the detected region gives no string', () => {
  const detected = examples.parcelOutput('box')
  const read = examples.parcelOutput('read')
  assert.deepEqual(detected, { box: { x: 96, y: 81, width: 138, height: 50 } })
  assert.deepEqual(read, { text: 'A0-17' })
  assert.equal(read.text.codePointAt(1), 0x30)
})
