import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { anomalyResults } from '../lesson/anomaly-demo.js'

test('no cutoff on this absolute-brightness score catches the dent without also flagging normal reflection', () => {
  for (let cutoff = 0; cutoff <= 255; cutoff += 1) {
    const parts = anomalyResults(cutoff)
    const dent = parts.find(part => part.id === 'dent')
    const reflection = parts.find(part => part.id === 'reflection')
    assert.equal(dent.difference, 52)
    assert.equal(reflection.difference, 54)
    if (dent.candidate) assert.equal(reflection.candidate, true, `cutoff ${cutoff}`)
  }
})

test('the anomaly comparison teaches the feature limit and offers acquisition, feature, and reference follow-ups', () => {
  const lesson = readFileSync(new URL('../components/AnomalyLesson.vue', import.meta.url), 'utf8')
  assert.match(lesson, /data-feature-limit/)
  assert.match(lesson, /찍힘\s+\{\{ dentScore \}\}가 후보라면 정상 반사\s+\{\{ reflectionScore \}\}도 후보입니다/)
  for (const cue of ['acquisition', 'shape', 'references']) {
    assert.ok(lesson.includes(`data-feature-followup="${cue}"`))
  }
})
