import assert from 'node:assert/strict'
import test from 'node:test'
import { centerResponses, outputs } from '../lesson/channel-demo.js'
import { noisyPixel } from '../lesson/brown.js'

test('P10 simulated brightness noise is reproducible, bounded, and clips at both limits', () => {
  const samples = Array.from({ length: 300 }, (_, i) => noisyPixel([0, 128, 255], i))
  assert.ok(samples.some(([r]) => r > 0))
  assert.ok(samples.some(([,,b]) => b < 255))
  samples.forEach(([r, g, b], i) => {
    assert.ok(Math.abs(g - 128) <= 48)
    assert.equal(r, Math.max(0, g - 128))
    assert.equal(b, Math.min(255, 255 + g - 128))
    assert.deepEqual(noisyPixel([0, 128, 255], i), [r, g, b])
  })
})

test('P31 combines the center of three channels at the selected output position', () => {
  assert.deepEqual(centerResponses, [[195, 165, 120], [153, 129, 96]])
  centerResponses.forEach((v, i) => assert.equal(v.reduce((a, b) => a + b), outputs[i][1][1]))
})
