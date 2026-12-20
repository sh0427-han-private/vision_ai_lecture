import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

function read(path) {
  return readFileSync(new URL('../' + path, import.meta.url), 'utf8')
}

test('P13 keeps one photographic base and uses a shared full frame and close-up for each of three local conditions', () => {
  const component = read('components/AppleSurface.vue')
  assert.match(component, /import \{ normalApple \}/)
  assert.match(component, /<image :href="normalApple"/)
  assert.match(component, /:viewBox="closeup \? roi\.join\(' '\) : frame"/)
  assert.match(component, /'glare'/)
  assert.match(component, /'damage'/)
  const panel = read('components/SurfaceComparison.vue')
  assert.match(panel, /<AppleSurface :surface="sample\.surface" marked\s*\/>/)
  assert.match(panel, /<AppleSurface :surface="sample\.surface" closeup\s*\/>/)
  const section = read('units/A.md').split('lectureNumber: P13')[1]
  assert.match(section, /<SurfaceComparison\s*\/>/)
  assert.doesNotMatch(section, /<AppleComparisons|brightness\(/)
})

test('P47 swaps each unaltered object across backgrounds; the background rule alone reverses both outcomes', async () => {
  const { shortcutScenes, surfaceExamples, roi } = await import('../lesson/apple-inspection.js')
  assert.deepEqual(surfaceExamples.map(x => [x.surface, x.defective]), [
    ['intact', false], ['glare', false], ['damage', true],
  ])
  assert.deepEqual(roi, [184, 108, 84, 84])
  const [training, evaluation] = shortcutScenes
  for (const original of training.samples) {
    const swapped = evaluation.samples.find(x => x.surface === original.surface)
    assert.equal(swapped.defective, original.defective)
    assert.notEqual(swapped.background, original.background)
    assert.equal(original.predictedDefect, original.defective)
    assert.notEqual(swapped.predictedDefect, swapped.defective)
  }
  const section = read('units/F.md').split('lectureNumber: P47')[1]
  assert.match(section, /<ShortcutComparison v-if="!step"\s*\/>/)
  assert.match(section, /실제 모델/)
  assert.doesNotMatch(section, /<ConditionComparisons/)
})
