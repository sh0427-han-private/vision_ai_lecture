import assert from 'node:assert/strict'
import test from 'node:test'

test('actual pixels in the synthetic clip produce growing taillight spans', async () => {
  const { width, height, frameSpecs, renderFrame, analyzeFrame } = await import('../lesson/dashcam.js')
  const spans = []
  assert.deepEqual(frameSpecs.map(frame => frame.ms), [0, 250, 500])
  for (const spec of frameSpecs) {
    const image = renderFrame(spec)
    const { lamps, lane, laneCount } = analyzeFrame(image)
    assert.equal(image.length, width * height * 4)
    spans.push(lamps.width)
    assert.equal(laneCount, 574)
    assert.equal(lane.length, width * height)
  }
  assert.deepEqual(spans, [17, 21, 29])
})

test('same pose with glare washes out red lights and adds false lane candidates', async () => {
  const { frameSpecs, width, renderFrame, analyzeFrame } = await import('../lesson/dashcam.js')
  const spec = frameSpecs.at(-1)
  const normal = analyzeFrame(renderFrame(spec))
  const glare = analyzeFrame(renderFrame(spec, true))
  assert.ok(normal.lamps)
  assert.equal(glare.lamps, null)
  assert.equal(glare.laneCount, 2318)
  assert.ok(glare.laneCount > normal.laneCount * 2)
  assert.equal(normal.lane[117 * width + 190], 0)
  assert.equal(glare.lane[117 * width + 190], 1)
})

test('the analyzer sees only supplied pixels and reports no signal for black input', async () => {
  const { width, height, analyzeFrame } = await import('../lesson/dashcam.js')
  const black = analyzeFrame(new Uint8ClampedArray(width * height * 4))
  assert.equal(black.lamps, null)
  assert.equal(black.laneCount, 0)
})
