import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')

test('P04 offers all eight v14 chapters through the original deck route', () => {
  const block = read('units/A.md').split('lectureNumber: P04')[1].split('lectureNumber: P05')[0]
  assert.match(block, /clicks: 7/)
  assert.match(block, /<ParkPixels\s*\/>/)
  const view = read('components/ParkPixels.vue')
  assert.match(view, /useSlideContext/)
  assert.match(view, /<iframe[\s\S]+sandbox="allow-scripts"/)
  assert.doesNotMatch(view, /allow-same-origin|allow-popups|target="_blank"[^>]*>[^<]*3D/)
  const frame = read('lesson/park-vision.txt')
  assert.match(frame, /id="still"[^>]+src="__LECTURE_PARK_PNG__"/)
  assert.doesNotMatch(frame, /src="data:image\/png;base64/)
  assert.match(frame, /crop=\{x:852,y:537,n:160\}/)
  assert.match(frame, /inspectN=40/)
  assert.match(frame, /event\.source\s*!==\s*parent/)
  assert.match(view, /event\.source\s*!==\s*frame\.value\?\.contentWindow/)
})
