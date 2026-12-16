import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8')

test('P01 and P14 share three drawn examples of different outputs', async () => {
  const { everyday } = await import('../lesson/everyday.js')
  assert.deepEqual(everyday.map(it => it.scene), ['album', 'floor', 'meeting'])
  for (const file of ['OpeningExample','TaskExamples'])
    assert.match(read('components/'+file+'.vue'), /<EverydayScene /)
  const src=read('components/EverydayScene.vue')
  for (const out of ['selection','box','mask'])
    assert.match(src,new RegExp('data-output="'+out+'"'))
})

test('P02 highlights intersection and leaves a traditional vision region outside AI', () => {
  const src = read('components/VisionSets.vue')
  assert.match(read('units/A.md'), /<VisionSets\s+\/>/)
  assert.match(src,/data-set="ai-ml-dl"/)
  assert.match(src,/data-set="cv"/)
  assert.match(src,/data-set="vision-ai"[^>]+:clip-path=/)
  assert.match(src,/전통 영상 처리/)
})

test('workflow, method choice and RGB-to-features are drawn examples', () => {
  for (const [unit,cmp] of [['A','InspectionSteps'],['B','InspectionOptions'],['D','ChannelFilters']])
    assert.match(read('units/'+unit+'.md'),new RegExp('<'+cmp+'\\s*\\/>'))
  assert.match(read('components/ChannelFilters.vue'),/data-output-map/)
})

test('two multichannel filters run on the same synthetic RGB input and make differently oriented maps', async () => {
  const { inputs, kernels, outputs } = await import('../lesson/channel-demo.js')
  assert.equal(inputs.flat(2).length,75)
  assert.deepEqual(kernels.map(k=>k.flat().length),[9,9])
  assert.deepEqual(outputs, [
    [[480,480,0],[480,480,0],[480,480,0]],
    [[0,0,0],[378,378,378],[378,378,378]],
  ])
})
