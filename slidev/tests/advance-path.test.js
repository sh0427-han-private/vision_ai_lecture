import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'

const units = new URL('../units/', import.meta.url)
const deck = readdirSync(units).sort().filter(name => name.endsWith('.md'))
  .map(name => readFileSync(new URL(name, units), 'utf8')).join('\n')
const fronts = [...deck.matchAll(/^lectureNumber: P(\d+)\n([\s\S]*?)^---$/gm)]
test('a single advance path retains 59 stable lessons and all representative outcomes', () => {
  assert.equal(fronts.length, 59)
  const expected = {
    1: 1, 2: 2, 3: 2, 4: 5, 8: 2, 9: 1, 11: 1, 14: 2, 18: 2, 23: 1, 26: 1, 27: 1, 30: 2,
    32: 1, 33: 1, 34: 13, 35: 4, 36: 0, 39: 1, 41: 2, 43: 8, 46: 4, 47: 1, 55: 1, 58: 1, 59: 1,
  }
  for (const [i, [, id, front]] of fronts.entries()) {
    assert.equal(Number(id), i + 1)
    if (Number(id) in expected)
      assert.equal(Number(front.match(/^clicks: (\d+)$/m)?.[1] ?? 0), expected[Number(id)], 'P' + id)
  }
})
