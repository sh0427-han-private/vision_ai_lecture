import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { anomalyCutoffs, anomalyResults } from '../lesson/anomaly-demo.js'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('P08 starts on the ball and advances through frame processing and glare without a timer', () => {
  const host = read('components/P08Frames.vue')
  assert.match(host, /const step = useLectureStep\(2\)/)
  assert.match(host, /step\.value > 0/)
  assert.match(host, /:glare="step === 2"/)
  assert.match(host, /<RoadFrames v-if="road"/)
  assert.ok(host.includes('prefers-reduced-motion: reduce'))
  const scene = read('components/RoadFrames.vue')
  assert.match(scene, /defineProps\(\{ glare: Boolean \}\)/)
  assert.match(scene, /const current = computed\(\(\) => props.glare \? washed : frames\[selectedFrame.value\]\)/)
  assert.doesNotMatch(scene, /setInterval|setTimeout|requestAnimationFrame/)
  assert.match(scene, /FSD \(Supervised\)/)
  assert.match(scene, /운전자.*감독/)
  assert.match(scene, /실제.*아닙니다/)
  const sources = read('SOURCES.md')
  assert.match(sources, /tesla\.com\/support\/fsd/)
  assert.match(sources, /tesla\.com\/ownersmanual\//)
})

test('P46 separates predictions from labels, including alternative text, and has a clean reset', () => {
  const lesson = read('components/AnomalyLesson.vue')
  assert.match(lesson, /:aria-pressed="cutoff === item.value"/)
  assert.match(lesson, /v-if="revealed"> · 후보 \{\{ item.candidates \}\}/)
  assert.match(lesson, /const revealed = computed\(\(\) => step.value === 2\)/)
  assert.match(lesson, /revealed \? item\.name/)
  assert.match(lesson, /:revealed="revealed"/)
  assert.match(lesson, /v-if="revealed" class="p46-note feature-review"/)
  assert.match(lesson, /function resetComparison\(\) \{[^}]*cutoff.value = defaultAnomalyCutoff[^}]*prev\(\)/)
  assert.match(read('components/AnomalyPartScene.vue'), /revealed \? sceneLabel\[scene\]/)
  assert.deepEqual(anomalyCutoffs.map(cutoff => [cutoff, ...anomalyResults(cutoff)
    .filter(part => part.candidate).map(part => part.id)]), [[30, 'dent', 'reflection'], [53, 'reflection'], [55]])
})

test('P08 and P46 have consistent screen and presenter handoffs', () => {
  const guide = read('SPEAKER_RUN_SHEET.md')
  for (const [id, file, pattern] of [
    ['P08', 'A', /느리게 재생.*도로 영상.*후미등.*역광/],
    ['P46', 'F', /30.*53.*55.*정답 보기.*L2 거리.*720.*데이터별 방법/],
  ]) {
    const note = read('units/' + file + '.md').split('lectureNumber: ' + id)[1].split('lectureNumber:')[0].replaceAll('\n', ' ')
    assert.match(note, pattern)
    assert.match(guide.split('\n').find(line => line.startsWith('| [' + id + ']')), pattern)
  }
})

test('P46 data methods use separate examples, not the answers for A / B / C', () => {
  const dataTab = read('components/InspectionData.vue')
  assert.doesNotMatch(dataTab, /anomaly-demo|AnomalyPartScene|찍힘|반사/)
  assert.match(dataTab, /고리/)
})
