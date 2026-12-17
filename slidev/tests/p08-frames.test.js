import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('P08 keeps the existing title and uses frames without reintroducing cart tracking', () => {
  const p08 = read('units/A.md').match(/lectureNumber: P08[\s\S]*?(?=lectureNumber: P09)/)?.[0]
  assert.ok(p08)
  assert.match(p08, /title: "프레임을 시간순으로 쌓으면 영상이 됩니다"/)
  assert.match(p08, /<P08Frames\s*\/>/)
  assert.doesNotMatch(p08, /카트|추적|트래킹|tracking/i)
  const lesson = read('components/P08Frames.vue')
  assert.doesNotMatch(lesson, /카트|추적|트래킹|tracking/i)
  assert.match(lesson, /v-for="frame in oneSecond"/)
  assert.match(lesson, /<EquipmentFrame :frame="oneSecond\[0\]"/)
})
