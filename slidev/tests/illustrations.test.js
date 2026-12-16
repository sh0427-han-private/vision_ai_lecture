import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = p => readFileSync(new URL('../'+p, import.meta.url),'utf8')

test('P01 introduces the album and P14 keeps three drawn output examples', async () => {
  const { everyday } = await import('../lesson/everyday.js')
  assert.deepEqual(everyday.map(it => it.scene), ['album', 'floor', 'meeting'])
  assert.match(read('components/OpeningExample.vue'), /<EverydayScene scene="album"/)
  const tasks = read('components/TaskExamples.vue')
  assert.match(tasks, /<EverydayScene /)
  assert.match(tasks, /everyday/)
  const src=read('components/EverydayScene.vue')
  for (const out of ['selection','box','mask'])
    assert.match(src,new RegExp('data-output="'+out+'"'))
})

test('P02 uses nested SVG ellipses and highlights only the AI/CV intersection', () => {
  const src = read('components/VisionSets.vue')
  const p02 = read('units/A.md').split('lectureNumber: P02')[1].split('lectureNumber:')[0]
  assert.match(p02, /<VisionSets\s+\/>/)
  const find = name => {
    const tag = src.match(new RegExp('<ellipse[^>]*data-set="' + name + '"[^>]*>'))?.[0]
    assert.ok(tag, name)
    return ['cx','cy','rx','ry'].map(attr => Number(tag.match(new RegExp(' ' + attr + '="([0-9.]+)"'))?.[1]))
  }
  const ai = find('ai'), ml = find('ml'), dl = find('dl'), cv = find('cv')
  const inside = (shape,x,y) => ((x-shape[0])/shape[2])**2 + ((y-shape[1])/shape[3])**2 < 1
  const perimeter = ([cx,cy,rx,ry]) => Array.from({length:360},(_,i) => {
    const a = i * Math.PI / 180
    return [cx + rx*Math.cos(a), cy + ry*Math.sin(a)]
  })
  assert.ok(perimeter(ml).every(p=>inside(ai,...p)))
  assert.ok(perimeter(dl).every(p=>inside(ml,...p)))
  for (const shape of [ai, ml, dl]) {
    assert.ok(perimeter(cv).some(p=>inside(shape,...p)))
    assert.ok(perimeter(cv).some(p=>!inside(shape,...p)))
  }
  assert.match(src, /useId\(\)/)
  assert.match(src, /data-set="vision-ai"[^>]+:clip-path=/)
  assert.match(src, /컴퓨터 비전.*Computer Vision/s)
  assert.match(src, /[부품 ]3개/)
  assert.match(p02, /넓이는 비율/)
})

test('workflow, method choice and RGB-to-features are drawn examples', () => {
  for (const [unit,cmp] of [['A','InspectionIntroduction'],['B','InspectionOptions'],['D','ChannelFilters']])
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
