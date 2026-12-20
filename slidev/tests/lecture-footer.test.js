import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8')
test('credit belongs only to the common numbered footer; the cover remains title only', () => {
  const credit = '메모리 설비/부품기술팀 한상훈(sh0427.han)'
  const source = read('components/LectureSlide.vue')
  const footer = source.match(/<footer\b[^>]*>([\s\S]+?)<\/footer>/)[1]
  assert.ok(footer.includes('<LectureFolio :number="number"'))
  assert.ok(read('components/ConvolutionSample.vue').includes('<LectureFolio v-if="number"'))
  const folio = read('components/LectureFolio.vue')
  assert.ok(folio.includes(credit))
  assert.ok(folio.indexOf(credit) < folio.indexOf('{{ number }}'))
  for (const component of [source, read('components/ConvolutionSample.vue'), read('components/CnnAppleWalk.vue')]) {
    const content = component.match(/<footer\b[^>]*>([\s\S]+?)<\/footer>/)[1]
    assert.match(content.trim(), /^<LectureFolio [^>]+\/>$/)
    assert.doesNotMatch(component, /lecture-takeaway|\bfoot:/)
  }
  for (const id of 'ABCDEFGHI') {
    assert.doesNotMatch(read('units/' + id + '.md'), /\bfoot=/)
  }
  assert.ok(!read('slides.md').includes(credit))
})
