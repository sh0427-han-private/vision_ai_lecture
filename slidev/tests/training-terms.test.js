import assert from 'node:assert/strict'
import test from 'node:test'
import { trainingCounts, sgdExample, lossExamples, epochAxis, lossAxis } from '../lesson/training-terms.js'

test('only the training partition supplies batches; repeating is not new data', () => {
  assert.deepEqual(trainingCounts, { train: 700, validation: 150, test: 150, batchSize: 100, batches: 7, epochs: 3, updates: 21 })
  assert.equal(trainingCounts.batches * trainingCounts.batchSize, trainingCounts.train)
  assert.equal(trainingCounts.batches * trainingCounts.epochs, trainingCounts.updates)
})

test('two plain SGD step sizes use the same signed gradient at the same W', () => {
  const { weight, gradient, choices } = sgdExample
  assert.equal(weight, .5)
  assert.equal(gradient, -12)
  assert.deepEqual(choices.map(x => x.end), [1.1, 1.7])
  for (const { rate, end } of choices) assert.ok(Math.abs((weight - rate * gradient) - end) < 1e-9)
})

test('schematic losses share axes, with three different train vs validation histories', () => {
  assert.deepEqual(epochAxis, [1, 8])
  assert.deepEqual(lossAxis, [0, 1])
  for (const example of lossExamples) for (const series of [example.train, example.validation]) {
    assert.equal(series.length, epochAxis[1]); assert.ok(series.every(v => v >= lossAxis[0] && v <= lossAxis[1]))
  }
  const [under, learning, over] = lossExamples
  assert.ok(under.train.at(-1) > .6 && under.validation.at(-1) > .6)
  assert.ok(learning.train.at(-1) < .3 && learning.validation.at(-1) < .3)
  assert.ok(over.train.at(-1) < over.train[3] && over.validation.at(-1) > over.validation[3])
})
