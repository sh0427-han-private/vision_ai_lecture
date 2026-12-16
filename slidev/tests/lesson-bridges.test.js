import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function slideDeclaration(unit, n) {
  const body = readFileSync(new URL('../units/' + unit + '.md', import.meta.url), 'utf8')
  return body.match(new RegExp('<LectureSlide number="' + n + '"[^>]*>'))?.[0]
}

test('novice handoffs name the default apple output, window reuse, held-out selection, and the supplement', () => {
  assert.match(slideDeclaration('B', 'P14'), /입력.*상태.*위치.*모양/)
  assert.match(slideDeclaration('C', 'P19'), /작은 창을 옮겨도 같은 계산/)
  assert.match(slideDeclaration('G', 'P48'), /검증에서.*기준을 고르고.*테스트에서는.*바꾸지 않습니다/)
  assert.match(slideDeclaration('H', 'P55'), /본편 120분.*보충 18분.*특징.*사진/)
})
