import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function slideDeclaration(unit, n) {
  const body = readFileSync(new URL('../units/' + unit + '.md', import.meta.url), 'utf8')
  return body.match(new RegExp('<LectureSlide number="' + n + '"[^>]*>'))?.[0]
}

test('novice handoffs name the default apple output, window reuse, held-out selection, and the final inspection question', () => {
  assert.match(slideDeclaration('B', 'P14'), /입력.*상태.*위치.*모양/)
  assert.match(slideDeclaration('C', 'P19'), /작은 창을 옮겨도 같은 계산/)
  assert.match(slideDeclaration('G', 'P48'), /가상 검증.*25건.*기준/)
  assert.match(slideDeclaration('H', 'P55'), /웨이퍼.*알림.*통과/)
})
