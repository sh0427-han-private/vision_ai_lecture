import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import {
  addPadding, adjustBrightness, appleBoxes, convolutionInput, correlate, correlationBreakdown, crop, edgeKernel,
  evaluate, logic, luma, maxPool, nextWeight, overlap, paddingInput, poolInput, regression, sumKernel,
} from '../lesson/calculations.js'

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8')

test('the cover contains only the course title and the first unit follows it', () => {
  const [, config, body, next] = read('../slides.md').split(/^---$/m)
  assert.match(config, /^title: Vision AI 기초$/m)
  assert.match(config, /^duration: 138min$/m)
  const cover = body.replace(/<!--[\s\S]*?-->/g, '').trim()
  assert.match(cover, /^<main\b[^>]*>\s*<h1>Vision AI 기초<\/h1>\s*<\/main>$/)
  assert.equal(next.trim(), 'src: ./units/A.md')
})

test('the interactive deck preserves its current titles and the historical slide IDs', () => {
  const approvedTitles = JSON.parse(read('./slidev-titles.json'))
  const manifest = JSON.parse(read('../../docs/two_hour_manifest.json'))
  const entry = read('../slides.md')
  const imports = [...entry.matchAll(/^src: \.\/units\/([A-I]\.md)$/gm)].map(match => match[1])
  assert.deepEqual(imports, [...'ABCDEFGHI'].map(letter => `${letter}.md`))
  let nextSlide = 0
  const entries = Object.values(manifest.decks).flat()
  for (const [index, file] of imports.slice(0, 8).entries()) {
    const unit = read(`../units/${file}`)
    const slides = [...unit.matchAll(/^lectureNumber: (P\d+)\nconcept: ([\w-]+)\ntitle: (".*")\n/gm)]
    const headings = [...unit.matchAll(/<(?:LectureSlide|ConvolutionSample)\b[^>]*>/g)]
      .map(([tag]) => ['number', 'concept', 'title'].map(name => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]))
    assert.equal(headings.length, slides.length, file)
    const block = manifest.blocks[index]
    assert.equal(slides.length, block.end - block.start + 1, file)
    for (const [slideIndex, [, number, concept, title]] of slides.entries()) {
      const expected = entries[nextSlide++]
      assert.equal(number, `P${String(nextSlide).padStart(2, '0')}`)
      assert.equal(concept, expected.concept)
      const heading = JSON.parse(title)
      assert.ok(heading.trim(), number)
      assert.equal(heading, approvedTitles[number], `${number}: Slidev title changed`)
      assert.deepEqual(headings[slideIndex], [number, concept, heading], `${number}: visible heading differs`)
    }
  }
  assert.equal(nextSlide, 55)
  assert.equal(Object.keys(approvedTitles).length, nextSlide)
  assert.equal(new Set(entries.map(slide => slide.concept)).size, 55)
  assert.equal(manifest.blocks.reduce((sum, block) => sum + block.minutes, 0), 120)
})

test('staged Pages links land on the matching Slidev slides', async () => {
  const { legacySlide } = await import('../../scripts/write-slidev-entrypoints.mjs')
  assert.equal(legacySlide({ first: 2, count: 13 }, '#slide-last'), 14)
  assert.equal(legacySlide({ first: 15, count: 42 }, '#slide-21'), 35)
  assert.equal(legacySlide({ first: 15, count: 42 }, '#slide-99'), 56)
  assert.equal(legacySlide({ first: 15, count: 42 }, '#slide-0'), 15)
  assert.equal(legacySlide({ first: 1, hashFirst: 2, count: 13 }, ''), 1)
  assert.equal(legacySlide({ first: 1, hashFirst: 2, count: 13 }, '#slide-7'), 8)
  assert.equal(legacySlide({ first: 1, concepts: { 'split-check': 40 } }, '#ref-split-check'), 40)
  assert.equal(legacySlide({ first: 1, concepts: {} }, '#ref-unknown'), 1)
  assert.equal(legacySlide({ first: 1, concepts: {} }, '#ref-__proto__'), 1)
})

test('generated Pages entrypoints preserve representative legacy URLs', t => {
  const stage = mkdtempSync(join(tmpdir(), 'vision-ai-pages-'))
  t.after(() => rmSync(stage, { recursive: true, force: true }))
  mkdirSync(join(stage, 'slidev'))
  writeFileSync(join(stage, 'slidev', 'index.html'), '<!doctype html>')
  const generator = fileURLToPath(new URL('../../scripts/write-slidev-entrypoints.mjs', import.meta.url))
  execFileSync(process.execPath, [generator, stage])

  const base = 'https://example.test/vision_ai_lecture/'
  const cases = [
    ['index.html', 1],
    ['intro.html#slide-1', 2],
    ['intro.html#slide-last', 14],
    ['vision_ai_course.html#slide-1', 15],
    ['vision_ai_course.html#slide-last', 56],
    ['cnn.html', 20],
    ['docs/index.html#slide-7', 8],
    ['docs/intro.html#slide-last', 14],
    ['docs/vision_ai_course.html#slide-last', 56],
    ['learning/index.html#ref-sharing', 31],
    ['learning/index.html#ref-actual-map', 36],
    ['vision_ai_course.html#slide-22', 36],
    ['learning/activities.html#ref-kernel-check', 31],
    ['learning/activities.html#ref-split-check', 40],
    ['learning/index.html#ref-unknown', 1],
  ]
  for (const [legacy, slide] of cases) {
    const legacyUrl = new URL(legacy, base)
    const html = readFileSync(join(stage, legacy.split('#')[0]), 'utf8')
    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1]
    assert.ok(script, legacy)
    let destination
    runInNewContext(script, {
      location: { hash: legacyUrl.hash, replace: path => { destination = new URL(path, legacyUrl).href } },
    }, { timeout: 500 })
    assert.equal(destination, `${base}slidev/#/${slide}`, legacy)
  }
})

test('original core stays 55/120; integrated supplement follows P55 and adds 4/18', async () => {
  const { courseUnits, coreCourseUnits, coreMinutes, supplementUnit, supplementMinutes, totalMinutes } = await import('../lesson/course.js')
  assert.equal(coreCourseUnits.length, 7)
  assert.deepEqual([coreMinutes,supplementMinutes,totalMinutes], [120,18,138])
  let first = 1
  for (const unit of courseUnits) {
    assert.equal(unit.first, first)
    assert.ok(unit.last >= first)
    first = unit.last + 1
  }
  assert.equal(coreCourseUnits.at(-1).last, 55)
  assert.equal(first, 60)
  assert.deepEqual([supplementUnit.first,supplementUnit.last], [56,59])
  const core = JSON.parse(read('../../docs/two_hour_manifest.json'))
  const supplemental = JSON.parse(read('../lesson/supplement-manifest.json'))
  assert.equal(supplemental.length,4)
  assert.equal(supplemental.reduce((sum,s)=>sum+s.minutes,0),18)
  const unit = read('../units/I.md')
  const headings = [...unit.matchAll(/<LectureSlide\b[^>]*>/g)].map(([tag]) =>
    ['number','concept','title'].map(name => tag.match(new RegExp(' '+name+'="([^"]+)"'))?.[1]))
  const fronts = [...unit.matchAll(/^lectureNumber: (P\d+)\nconcept: ([\w-]+)\ntitle: (".*")\n/gm)]
    .map(([,number,concept,title])=>[number,concept,JSON.parse(title)])
  const declared = supplemental.map(s=>[s.number,s.concept,s.title])
  assert.deepEqual(headings,declared)
  assert.deepEqual(fronts,declared)
  assert.deepEqual(supplemental.map(row=>row.number),['P56','P57','P58','P59'])
  assert.equal(new Set([...Object.values(core.decks).flat().map(s=>s.concept), ...declared.map(s=>s[1])]).size,59)
})

test('splitting by apple keeps every frame while removing overlap between datasets', async () => {
  const { splitAppleFrames } = await import('../lesson/calculations.js')
  assert.equal(typeof splitAppleFrames, 'function')
  const byFrame = splitAppleFrames('frame')
  const byApple = splitAppleFrames('apple')
  assert.deepEqual(byFrame.shared, ['A', 'B', 'C', 'D'])
  assert.deepEqual(byApple, { train: ['A1', 'A2', 'B1', 'B2'], validation: ['C1', 'C2'], test: ['D1', 'D2'], shared: [] })
  for (const { train, validation, test } of [byFrame, byApple]) {
    assert.deepEqual([train.length, validation.length, test.length], [4, 2, 2])
    assert.deepEqual([...train, ...validation, ...test].sort(), ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'D1', 'D2'])
  }
})

test('convolution, stride, padding and pooling produce the approved teaching arrays', () => {
  assert.deepEqual(correlate(convolutionInput, edgeKernel), [[-6, 12, 16], [-6, 8, 15], [-4, 2, 7]])
  assert.deepEqual(correlate(convolutionInput, edgeKernel, 2), [[-6, 16], [-4, 7]])
  assert.deepEqual(correlate(paddingInput, sumKernel), [[45]])
  assert.deepEqual(correlate(addPadding(paddingInput, 1), sumKernel), [[12, 21, 16], [27, 45, 33], [24, 39, 28]])
  assert.deepEqual(maxPool(poolInput), [[6, 4], [7, 9]])
})

test('the convolution walkthrough shows all nine signed products before adding them', () => {
  const first = correlationBreakdown(crop(convolutionInput, 0, 0, 3), edgeKernel)
  assert.deepEqual(first.products, [[1, 0, -3], [4, 0, -6], [7, 0, -9]])
  assert.deepEqual(first.rowSums, [-2, -2, -2])
  assert.equal(first.value, -6)

  const right = correlationBreakdown(crop(convolutionInput, 0, 1, 3), edgeKernel)
  assert.deepEqual(right.rowSums, [2, 4, 6])
  assert.equal(right.value, 12)
})

test('grayscale and light clipping preserve the original image math', () => {
  assert.equal(luma(255, 0, 0), 76)
  assert.equal(luma(0, 255, 0), 150)
  assert.equal(luma(0, 0, 255), 29)
  assert.equal(adjustBrightness(220, 1.5), 255)
})

test('training starts with prediction 1, loss 9 and follows the approved first update', () => {
  assert.deepEqual(regression(0.5), { predicted: 1, loss: 9, gradient: -12 })
  const weight = nextWeight(0.5)
  assert.ok(Math.abs(weight - 1.7) < 1e-12)
  assert.ok(Math.abs(regression(weight).loss - 0.36) < 1e-12)
})

test('thresholds reuse one 100-case cohort including ties at the threshold', () => {
  const counts = threshold => {
    const { tp, fn, fp, tn } = evaluate(threshold)
    return [tp, fn, fp, tn]
  }
  assert.deepEqual(counts(0.3), [20, 0, 30, 50])
  assert.deepEqual(counts(0.5), [18, 2, 4, 76])
  assert.deepEqual(counts(0.7), [11, 9, 2, 78])
  assert.deepEqual(counts(0.6), [18, 2, 4, 76])
  assert.equal(evaluate(0.5).precision, 18 / 22)
  assert.equal(evaluate(0.5).recall, 18 / 20)
  assert.equal(evaluate(1).accuracy, 0.8)
})

test('AND and both XOR presets agree with the shown truth table', () => {
  const points = [[0, 0], [0, 1], [1, 0], [1, 1]]
  assert.deepEqual(points.map(([x, y]) => logic('and', x, y, 1, -1.2, false)), [0, 0, 0, 1])
  assert.deepEqual(points.map(([x, y]) => logic('xor', x, y, 1, -1, false)), [1, 1, 1, 0])
  assert.deepEqual(points.map(([x, y]) => logic('xor', x, y, 1, -1, true)), [0, 1, 1, 0])
})

test('IoU uses the same coordinates that draw the apple overlay', () => {
  const result = overlap(appleBoxes.target, appleBoxes.prediction)
  assert.equal(result.intersection, 2340)
  assert.equal(result.union, 5290)
  assert.equal(result.iou, 2340 / 5290)
})
