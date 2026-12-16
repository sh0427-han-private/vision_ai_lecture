import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseSync } from '@slidev/parser/core'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')

test('speaker run sheet covers the 59 stable lecture links in order', () => {
  const guide = read('SPEAKER_RUN_SHEET.md')
  const rows = Array.from(guide.matchAll(/^\| \[(P\d{2})\]\(https:\/\/sh0427-han-private\.github\.io\/vision_ai_lecture\/slidev\/#\/(\d+)\) \| ([^\n|]+) \|$/gm))
  assert.equal(rows.length, 59)
  for (const [index, [, number, hash, cue]] of rows.entries()) {
    assert.equal(number, 'P' + String(index + 1).padStart(2, '0'))
    assert.equal(Number(hash), index + 2, number)
    assert.ok(cue.trim().length >= 18, number)
  }
  assert.match(guide, /본편 120분/)
  assert.match(guide, /보충 18분/)
  assert.match(read('README.md'), /\(SPEAKER_RUN_SHEET\.md\)/)
})

test('Slidev extracts each speaker note separately from the learner slide and presenter mode stays off', () => {
  const slides = [...'ABCDEFGHI'].flatMap(letter => {
    const filename = 'units/' + letter + '.md'
    return parseSync(read(filename), filename).slides
  })
  assert.equal(slides.length, 59)
  for (const slide of slides) {
    assert.ok(slide.note?.trim(), slide.frontmatter.lectureNumber)
    assert.ok(!slide.content.includes(slide.note.trim()), slide.frontmatter.lectureNumber)
  }
  assert.match(read('slides.md'), /^presenter: false$/m)
})
