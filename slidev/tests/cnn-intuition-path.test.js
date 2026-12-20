import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const content = ['C', 'D'].map(id => readFileSync(new URL(`../units/${id}.md`, import.meta.url), 'utf8')).join('\n')
const chapters = [...content.matchAll(/^lectureNumber: (P\d+)\n([\s\S]*?)(?=^lectureNumber: P\d+\n|(?![\s\S]))/gm)]
const get = n => chapters.find(([, id]) => id === `P${n}`)?.[2] ?? ''
const text = (chapter, prop) => get(chapter).match(new RegExp(`\\b${prop}="([^"]+)"`))?.[1] ?? ''
test('beginners see the transition to a separate two-input exercise and then to nonlinear behavior', () => {
  assert.match(text(20, 'foot'), /64×64.*가상.*다음.*숫자 두 개/)
  assert.match(text(21, 'lead'), /검사가 아닌 포장 연습.*초록.*1.*빨강.*0/)
  assert.match(text(25, 'foot'), /XOR.*입력.*다르게/)
  assert.match(text(26, 'lead'), /음수.*0.*양수.*그대로/)
})
test('default layer slides explain the shape tradeoff before demanding optional experiments', () => {
  assert.match(text(31, 'foot'), /필터 하나.*한 장.*가중치 27개/)
  assert.match(text(32, 'foot'), /3×3.*출력.*3×3.*2×2/)
  assert.match(text(33, 'foot'), /실제.*새로.*아닙니다/)
  assert.match(text(34, 'lead'), /왼쪽 위 2×2.*6.*출력/)
  assert.match(text(34, 'foot'), /가중치.*원래 위치/)
  assert.match(text(36, 'foot'), /정상 3.*불량 1.*설명용.*예측: 정상/)
})
test('retain all original chapter IDs and the existing compare and advance counts', () => {
  assert.deepEqual(chapters.map(([, id]) => id), Array.from({length: 18}, (_, i) => `P${i + 19}`))
  const counts={23:1,26:1,27:1,30:2,32:1,33:1,34:13,35:4,36:0}
  for (const [, id, body] of chapters)
    assert.equal(Number(body.match(/^clicks: (\d+)/m)?.[1] ?? 0), counts[Number(id.slice(1))] ?? 0)
  assert.match(get(35), /<CnnTrace \/>/)
  assert.match(text(35, 'foot'), /SqueezeNet1\.1.*확률이나.*불량 판정이 아닙니다/)
})
