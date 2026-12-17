import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('15 and 60 FPS use one exact clock, and the one-second primer is distinct', async () => {
  const { sourceFps, oneSecond, comparisonTicks, layers } = await import('../lesson/fps-sampling.js')
  assert.equal(sourceFps, 60)
  assert.deepEqual(oneSecond.map(f => f.ms), [0, 250, 500, 750])
  assert.deepEqual(comparisonTicks.map(t => t.tick), [68,69,70,71,72,73,74,75,76])
  assert.deepEqual(layers[0].timeline.filter(Boolean).map(f => f.tick), [68,72,76])
  assert.deepEqual(layers[1].timeline.filter(f=>f?.drop).map(f=>f.tick), [73,74])
  for (let i=0;i<layers[0].samples.length;i++)
    if (layers[0].samples[i]) assert.equal(layers[0].samples[i],layers[1].samples[i])
})

test('spatial example uses block averages of the same original pixels, not a different scratch', async () => {
  const { fineCrop, coarseCrop } = await import('../lesson/fps-sampling.js')
  assert.equal(fineCrop.length, 24)
  assert.equal(coarseCrop.length, 6)
  assert.deepEqual(coarseCrop, Array.from({length:6},(_,y)=>Array.from({length:6},(_,x)=>{
    const pixels = fineCrop.slice(y*4,y*4+4).flatMap(row=>row.slice(x*4,x*4+4))
    return pixels.reduce((a,b)=>a+b,0)/pixels.length
  })))
  assert.ok(Math.min(...coarseCrop.flat()) > Math.min(...fineCrop.flat()))
})
test('P08 replaces the road example with three ordinary lecture stages', () => {
  const source=read('components/P08Frames.vue')
  assert.match(source,/useLectureStep\(2\)/)
  assert.match(source,/data-equipment-fps/)
  assert.match(source,/data-source-tick/)
  assert.match(source,/data-spatial-sampling/)
  assert.doesNotMatch(source,/RoadFrames|dashcam|tesla|테슬라/i)
})

test('the common player clock shows held captured frames, never interpolated ones', async () => {
  const { heldFrameAt, layers } = await import('../lesson/fps-sampling.js')
  const [slow, fast] = layers
  assert.deepEqual([0,35,70,1200,1217,1234,1267,2390,2400].map(t=>[
    heldFrameAt(slow,t).tick, heldFrameAt(fast,t).tick
  ]), [[0,0],[0,2],[4,4],[72,72],[72,73],[72,74],[76,76],[140,143],[140,143]])
  assert.equal(heldFrameAt(slow, 1234), slow.samples[72])
  assert.equal(heldFrameAt(fast, 1234), fast.samples[74])
})

test('the longer common source and rates reveal two brief 60 FPS captures between consecutive 15 FPS grabs', async () => {
  const { clipDuration, source, layers, heldFrameAt, inspectionMoment } = await import('../lesson/fps-sampling.js')
  assert.equal(clipDuration, 2400)
  assert.equal(source.length, 144)
  const [low, high] = layers
  assert.equal(low.fps, 15)
  assert.equal(high.fps, 60)
  assert.equal(low.samples.filter(Boolean).length, 36)
  assert.equal(high.samples.filter(Boolean).length, 144)
  assert.deepEqual(low.samples.filter(f => f?.drop).map(f => f.tick), [])
  assert.deepEqual(high.samples.filter(f => f?.drop).map(f => f.tick), [73, 74])
  assert.equal(heldFrameAt(low,inspectionMoment).tick,72)
  assert.equal(heldFrameAt(high,inspectionMoment).tick,74)
  assert.strictEqual(low.samples[120],high.samples[120])
  assert.ok(high.samples.at(-1).waferX - high.samples[0].waferX > 100)
})
