import assert from 'node:assert/strict'
import test from 'node:test'
import { captureExamples } from '../lesson/capture-examples.js'
import { splitAppleFrames } from '../lesson/calculations.js'

test('both inspection labels occur under both brightness conditions without inventing new apples', () => {
  const asRows = captureExamples.map(({ apple, samples }) => [apple, ...samples.map(({ label, condition, effect }) => [label, condition, effect])])
  assert.deepEqual(asRows, [
    ['normal', ['정상', '기준 밝기', null], ['정상', '어두운 예', 'brightness(.48)']],
    ['defective', ['불량', '기준 밝기', null], ['불량', '어두운 예', 'brightness(.48)']],
  ])
})

test('frame split exposes a tested apple to training, whereas grouped split protects test apples', () => {
  const ids = frames => new Set(frames.map(frame => frame[0]))
  const naive = splitAppleFrames('frame')
  assert.ok([...ids(naive.test)].every(apple => ids(naive.train).has(apple)))
  const grouped = splitAppleFrames('apple')
  assert.ok([...ids(grouped.test)].every(apple => !ids(grouped.train).has(apple) && !ids(grouped.validation).has(apple)))
  assert.deepEqual(grouped.test, ['D1', 'D2'])
})
