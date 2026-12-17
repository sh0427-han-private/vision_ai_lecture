import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('15 and 30 FPS sample the same clock without interpolation or different playback speeds', async () => {
  const { sourceFps, oneSecond, comparisonTicks, layers, eventWindow } = await import('../lesson/fps-sampling.js')
  assert.equal(sourceFps, 60)
  assert.equal(oneSecond.length, 4)
  assert.deepEqual(oneSecond.map(f => f.ms), [0, 250, 500, 750])
  assert.deepEqual(comparisonTicks.map(t => t.ms.toFixed(1)), ['0.0','33.3','66.7','100.0','133.3','166.7'])
  assert.deepEqual(layers.map(row => row.fps), [15,30])
  assert.deepEqual(layers[0].samples.filter(Boolean).map(f => f.tick), [0,4,8])
  assert.deepEqual(layers[1].samples.filter(Boolean).map(f => f.tick), [0,2,4,6,8,10])
  assert.deepEqual(layers[0].samples.filter(f=>f?.drop).map(f=>f.ms), [])
  assert.deepEqual(layers[1].samples.filter(f=>f?.drop).map(f=>f.ms), [100])
  assert.deepEqual(eventWindow, { start:85, end:115 })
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
  assert.deepEqual([0, 35, 70, 100, 129, 134, 199, 200].map(t=>[
    heldFrameAt(slow,t).tick, heldFrameAt(fast,t).tick
  ]), [[0,0],[0,2],[4,4],[4,6],[4,6],[8,8],[8,10],[8,10]])
  assert.equal(heldFrameAt(slow, 100), slow.samples[2])
  assert.equal(heldFrameAt(fast, 100), fast.samples[3])
})
