import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const get = name => readFileSync(new URL('../'+name, import.meta.url))
const sha = content => createHash('sha256').update(content).digest('hex')

test('P34 preserves the pooling worksheet, then one embedded representative stage', () => {
  const unit = get('units/D.md').toString().split('lectureNumber: P34')[1].split('lectureNumber: P35')[0]
  assert.match(unit, /clicks: 1/)
  assert.match(unit, /<P34Pooling/)
  const panel = get('components/P34Pooling.vue').toString()
  assert.match(panel, /<WindowLab v-if="!step" mode="pool"/)
  assert.match(panel, /const REPRESENTATIVE = 3/)
  assert.match(panel, /CNN 전체 보기/)
  assert.doesNotMatch(panel, /<iframe|AlexNet/)
})

test('shared native CNN bundle matches its published fingerprints and teaches 4→16 maps', () => {
  const provenance = JSON.parse(get('public/cnn-visual/v6-provenance.json'))
  assert.equal(provenance.upstream_html_sha256, "a24aa711209e5c52d06bbb893bf1c28cebfe68a48ff48984c78d38c4a0a5f759")
  const bundle = get('public/cnn-visual/v6.mjs')
  assert.equal(sha(bundle), provenance.bundle_sha256)
  assert.equal(sha(get('public/redesign-fonts/PretendardVariable.woff2')), provenance.font_sha256)
  const code = bundle.toString()
  const payload = JSON.parse(code.match(/^const DATA_TEXT = (.+);$/m)[1])
  assert.equal(sha(payload), provenance.payload_sha256)
  const data = JSON.parse(payload)
  assert.equal(data.layers.length, 6)
  assert.deepEqual(data.input, [32,32,3])
  assert.deepEqual(data.layers[0].shape, [32,32,4])
  assert.deepEqual(data.layers[2].shape, [16,16,16])
  assert.deepEqual(data.layers[4].shape, [1024])
  assert.deepEqual(data.layers[5].shape, [3])
})
