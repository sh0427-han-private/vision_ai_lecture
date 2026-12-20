import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
test('first-time learners can distinguish examples from definitions, and read the two operators on a neuron', () => {
  const opening = read('../components/OpeningExample.vue')
  assert.match(opening, /전통적인 머신러닝의 한 예/)
  assert.match(opening, /딥러닝은 머신러닝의 한 갈래/)
  const gate = read('../components/GateExample.vue')
  assert.match(gate, /뉴런 하나/)
  assert.match(gate, /입력이 모두 0.*−1\.2/)
  assert.match(read('../units/C.md'), /위치마다.*따로.*가중치.*적/)
})
test('example dense head uses both complete feature rows; the worked example is not a measured score', async () => {
  const { features, rows } = await import('../lesson/dense-example.js')
  assert.deepEqual(features,[2,1,...Array(14).fill(0)])
  assert.deepEqual(rows.map(r=>r.weights.length), [16,16])
  assert.deepEqual(rows.map(r=>r.score), [3,1])
  for (const r of rows)
    assert.equal(r.score,r.weights.reduce((s,w,i)=>s+w*features[i],r.bias))
  assert.equal(rows.reduce((n,r)=>n+r.weights.length+1,0),34)
  assert.match(read('../components/NetworkDiagram.vue'), /설명용 숫자/)
  const svg = read('../../docs/assets/lesson/cnn_apple_architecture.svg')
  assert.doesNotMatch(svg, /Weight 0/)
  assert.equal(svg.match(/학습값 없음/g)?.length,4)
})
test('forward prediction is shared; reversing calculates gradients rather than immediately changing the weights',()=>{
  assert.match(read('../components/WeightTraceBeat.vue'), /학습과 추론.*순전파/)
  assert.match(read('../components/NetworkDiagram.vue'), /역전파.*기울기를.*옵티마이저/)
})

test('P36 names the Dense classifier on its own section line and distinguishes it from GAP', () => {
  const diagram = read('../components/NetworkDiagram.vue')
  const figure = read('../components/ArchitectureFigure.vue')
  assert.match(diagram, /:show-classifier-label="mode === 'backbone'"/)
  assert.match(diagram, /특징 추출기 · GAP로 채널별 평균 16개/)
  assert.match(diagram, /분류기 · Dense 2/)
  assert.match(figure, /showClassifierLabel && !props\.compact/)
  assert.match(figure, /data-arch-role="classifier" x="1039" y="356"[^>]*>Classifier · 분류기</)
})
