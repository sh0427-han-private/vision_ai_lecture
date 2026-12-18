import assert from 'node:assert/strict'
import test from 'node:test'
import { oneWeightTrace } from '../lesson/weight-trace.js'
import { regression, training } from '../lesson/calculations.js'
import { sgdExample } from '../lesson/training-terms.js'

test('trace shows a forward value, output and parameter sensitivities, then one SGD update', () => {
  const t = oneWeightTrace()
  assert.deepEqual([t.input,t.target,t.before.weight,t.before.predicted,t.before.loss],[2,4,.5,1,9])
  assert.deepEqual([t.error,t.outputGradient,t.weightGradient],[-3,-6,-12])
  assert.equal(t.weightGradient, t.outputGradient*t.input)
  assert.equal(t.weightGradient,regression(t.before.weight).gradient)
  assert.ok(Math.abs(t.after.weight - sgdExample.choices[1].end)<1e-10)
  assert.ok(Math.abs(t.after.predicted-3.4)<1e-10)
  assert.ok(Math.abs(t.after.loss-.36)<1e-10)
  assert.equal(t.rate,training.rate)
})
