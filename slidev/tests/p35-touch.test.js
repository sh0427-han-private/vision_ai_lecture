import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')
const p35 = read('../units/D.md').split('lectureNumber: P35')[1].split('lectureNumber: P36')[0]
const trace = read('../components/CnnTrace.vue')
const evidence = read('../components/FeatureEvidence.vue')

test('P35 uses four Slidev advances without adding another slide or navigation state', () => {
  assert.match(p35, /^clicks: 4$/m)
  assert.match(p35, /<CnnTrace\s*\/>/)
  assert.match(trace, /\$clicks\s*\}\s*=\s*useSlideContext\(\)/)
  assert.match(trace, /\$clicks\.value/)
  assert.match(trace, /step === 1[^>]*>/)
  assert.match(trace, /<FeatureEvidence\b/)
  assert.match(evidence, /v-for="\(channel, column\) in stage.channels"/)
})

test('P35 leaves gestures, shortcuts and focus to Slidev, even over feature maps', () => {
  for (const source of [trace, evidence]) {
    assert.doesNotMatch(source, /<button\b|\btabindex=|\.focus\(|@(?:key(?:up|down|press)|click|pointer|touch)|trace-launch/)
  }
})

test('P35 has a one-page print summary and distinguishes saved scores from probabilities', () => {
  assert.match(trace, /isPrintMode\.value && !isPrintWithClicks\.value/)
  assert.match(trace, /class="trace-summary"/)
  assert.match(p35, /미리 계산.*확률/)
  assert.match(trace, /169칸/)
})
