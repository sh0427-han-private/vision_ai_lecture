import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const file = path => new URL('../' + path, import.meta.url)
const read = path => readFileSync(file(path), 'utf8')

test('P04 uses native lecture content and six Slidev stages ending at RGB recombination', () => {
  const block = read('units/A.md').split('lectureNumber: P04')[1].split('lectureNumber: P05')[0]
  const view = read('components/ParkPixels.vue')
  assert.match(block, /clicks: 5/)
  assert.match(block, /<ParkPixels\s*\/>/)
  assert.match(view, /useLectureStep\(5\)/)
  assert.doesNotMatch(view, /park-steps|park-explanation|park-scene-description|arrayNote/)
  assert.match(view, /<canvas/)
  const shell = block.match(/<LectureSlide\b[^>]*>/)?.[0] ?? ''
  assert.doesNotMatch(shell, /\b(?:lead|foot)=/)
  assert.match(view, /Central Park in Autumn · Paul Harrison/)
  assert.match(view, /CC BY-SA 4\.0/)
  assert.doesNotMatch(view, /park-answer|park-flow/)
  assert.match(view, /\bpark-visual\s*\{[^}]*height:\s*324px/)
  assert.doesNotMatch(view, /park-tools|<button\b|<input\b/)
  assert.doesNotMatch(view, /<iframe|srcdoc|<header|<footer|postMessage|innerHTML/)
  assert.equal(existsSync(file('lesson/park-vision.txt')), false)
})

test('P04 scene math preserves the real 160 crop, 40 inspection and five-pixel reading', async () => {
  const { PARK_CROP, PARK_INSPECTION, PARK_TILE, interpolateParkScale } = await import('../lesson/park-renderer.js')
  assert.deepEqual(PARK_CROP, { x: 852, y: 537, n: 160 })
  assert.equal(PARK_INSPECTION, 40)
  assert.equal(PARK_TILE, 5)
  assert.equal(interpolateParkScale(2, 32, .5), 8)
  assert.equal(interpolateParkScale(32, 2, .5), 8)
  const engine = read('lesson/park-renderer.js')
  assert.match(engine, /export function createParkRenderer/)
  assert.doesNotMatch(engine, /querySelector|getElementById|postMessage|<script/)
})
