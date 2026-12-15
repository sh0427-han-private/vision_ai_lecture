import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const component = name => readFileSync(new URL(`../components/${name}.vue`, import.meta.url), 'utf8')

test('P35 stops pointer gestures at its launch button and within the open walkthrough', () => {
  // Slidev tracks pointerdown on an ancestor, before click or touchend.
  const launch = component('FeatureEvidence').match(/<button\b[^>]*class="trace-launch"[^>]*>/)?.[0]
  const trace = component('CnnTrace').match(/<section\b[^>]*class="lecture-interaction cnn-trace"[^>]*>/)?.[0]
  assert.match(launch, /@pointerdown\.stop/)
  assert.match(launch, /@click\.stop="following = true"/)
  assert.match(trace, /@pointerdown\.stop/)
})
