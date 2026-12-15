import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL(path, import.meta.url))
const metadata = JSON.parse(read('../figures/apple-feature-maps.json'))
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')
const readTrace = () => JSON.parse(read('../figures/apple-forward.json'))

test('P35 uses the original apple, preprocessing, features and pinned ImageNet weights', () => {
  const trace = readTrace()
  assert.equal(metadata.inputSha256, 'bf33421c012941a6587066cb77dee4a824baed3be3da7c5d3ad2c6e6c6073cce')
  assert.equal(sha256(read('../../' + metadata.source)), metadata.inputSha256)
  assert.equal(trace.featuresSha256, sha256(read('../figures/apple-feature-maps.json').toString().replaceAll('\r\n', '\n')))
  assert.equal(trace.weightsSha256, 'b8a52dc049b60e4b6ab68ad0df457362afab8b6304b2febdc1650a5dab4d7e7b')
  assert.equal(metadata.weights, 'IMAGENET1K_V1')
  assert.deepEqual(metadata.stages.map(s => s.shape), [[111, 111, 64], [27, 27, 256], [13, 13, 512]])
  const { mean, std } = metadata.preprocessing
  assert.equal(trace.device, 'cpu')
  assert.deepEqual(trace.rgb, [186, 32, 27])
  assert.equal(trace.normalized.length, 3)
  trace.rgb.forEach((value, i) => assert.ok(Math.abs((value / 255 - mean[i]) / std[i] - trace.normalized[i]) < 1e-6))
})

test('P35 displays the official top three of all 1,000 scores and averages every response cell', () => {
  const { scores, examples, maxAbsError } = readTrace()
  assert.equal(scores.length, 1000)
  assert.ok(scores.every(value => Number.isFinite(value) && value >= 0))
  assert.ok(maxAbsError >= 0 && maxAbsError < 1e-5)
  const ranking = scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a])
  assert.deepEqual(examples.map(e => e.index), ranking.slice(0, 3))
  assert.deepEqual(examples.map(e => [e.index, e.label, scores[e.index].toFixed(2)]), [
    [957, 'pomegranate', '27.05'], [952, 'fig', '25.88'], [948, 'Granny Smith', '24.70'],
  ])
  for (const { index, cells } of examples) {
    assert.equal(cells.length, 13 * 13)
    assert.ok(cells.every(v => Number.isFinite(v) && v >= 0))
    const average = cells.reduce((sum, v) => sum + v, 0) / cells.length
    assert.ok(Math.abs(average - scores[index]) < 1e-5)
    assert.notEqual(average, Math.max(...cells))
  }
})
