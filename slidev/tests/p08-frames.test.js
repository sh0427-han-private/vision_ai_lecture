import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('P08 keeps the existing title and starts with the frame-first component', () => {
  const p08 = read('units/A.md').match(/lectureNumber: P08[\s\S]*?(?=lectureNumber: P09)/)?.[0]
  assert.ok(p08)
  assert.match(p08, /title: "프레임을 시간순으로 쌓으면 영상이 됩니다"/)
  assert.match(p08, /<P08Frames\s*\/>/)
  assert.doesNotMatch(p08.match(/<LectureSlide [^\n]*/)?.[0] ?? '', /카트|추적|Tracking|ID/)
  const lesson = read('components/P08Frames.vue')
  assert.match(lesson, /showTracking = ref\(false\)/)
  assert.match(lesson, /<CartTracking\s*\/>/)
  assert.match(lesson, /v-for="frame in ballFrames"/)
  assert.match(lesson, /:frame="ballFrames\[frameIndex\]"/)
})

test('the four frames advance by equal elapsed times and equal horizontal distances', async () => {
  const { ballFrames } = await import('../lesson/ball-frames.js')
  assert.deepEqual(ballFrames.map(frame => [frame.number, frame.ms]), [[1, 0], [2, 250], [3, 500], [4, 750]])
  assert.deepEqual(ballFrames.slice(1).map((frame, index) => frame.x - ballFrames[index].x), [42, 42, 42])
  assert.ok(ballFrames[0].x >= 20 && ballFrames.at(-1).x <= 172)
  assert.equal(new Set(ballFrames.map(frame => frame.position)).size, 4)
})
