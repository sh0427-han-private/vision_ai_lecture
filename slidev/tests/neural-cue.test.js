import test from 'node:test'
import assert from 'node:assert/strict'
import { sameColorCue, xorScore } from '../lesson/calculations.js'
test('two hidden ReLUs form the existing XOR model’s same-colour intermediate, not its final prediction', () => {
  for (const [left,right,h1,h2] of [[0,0,0,1],[0,1,0,0],[1,0,0,0],[1,1,1,0]]) {
    const result = sameColorCue(left,right)
    assert.deepEqual(result.hidden.map(h=>h.value),[h1,h2])
    assert.equal(result.cue, Number(left===right))
    assert.equal(xorScore(left,right,true), left-right+1.5-2*result.cue)
  }
  const {hidden}=sameColorCue(0,0)
  assert.deepEqual(hidden.map(h=>[h.weighted,h.bias,h.pre,h.value]),[[0,-1,-1,0],[0,1,1,1]])
})
