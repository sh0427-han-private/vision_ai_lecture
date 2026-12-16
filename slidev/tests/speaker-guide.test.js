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

test('spoken cues follow the actual P06, P18, P30 and P58 demonstration order', () => {
  const guide = read('SPEAKER_RUN_SHEET.md')
  assert.match(guide, /조작 후 키보드로 다음 장이 안 넘어가면 화면 왼쪽 아래 →를 클릭/)
  const cues = [
    ['A', 'P06', /기본 점.*R·G·B.*배경.*눌러.*어느 채널/],
    ['B', 'P18', /검출.*25칸.*분할.*13칸.*25칸 중 정상.*기다/],
    ['D', 'P30', /먼저.*첫 창.*2에서 7.*−6.*다음 출력 칸.*12.*17/],
    ['I', 'P58', /직접 그린.*두 줄.*같을까요.*원래 픽셀 보기.*비스듬한 세 줄/],
  ]
  for (const [unit, number, pattern] of cues) {
    const file = 'units/' + unit + '.md'
    const slide = parseSync(read(file), file).slides.find(item => item.frontmatter.lectureNumber === number)
    const line = guide.split('\n').find(item => item.startsWith('| [' + number + ']'))
    assert.match(line ?? '', pattern, number + ' run sheet')
    assert.match(slide?.note ?? '', pattern, number + ' source note')
  }
})
