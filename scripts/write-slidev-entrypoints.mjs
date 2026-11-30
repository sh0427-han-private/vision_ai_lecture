import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

export function legacySlide({ first, hashFirst = first, count, concepts }, hash) {
  if (concepts) {
    const concept = hash.startsWith('#ref-') ? hash.slice(5) : ''
    return Object.hasOwn(concepts, concept) ? concepts[concept] : first
  }
  if (!hash || !count) return first
  if (hash === '#slide-last') return hashFirst + count - 1
  const number = hash.match(/^#slide-(\d+)$/)
  return number ? hashFirst + Math.min(count, Math.max(1, Number(number[1]))) - 1 : hashFirst
}

function redirectPage(path, route) {
  return `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vision AI 기초</title>
  <script>
    ${legacySlide.toString()}
    location.replace(${JSON.stringify(path)} + legacySlide(${JSON.stringify(route)}, location.hash));
  </script>
</head>
<body><p><a href="${path}${route.first}">Vision AI 인터랙티브 강의 열기</a></p></body>
</html>
`
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  if (!process.argv[2]) throw new Error('Pass the staged Pages directory after building the deck.')
  const target = resolve(process.argv[2])
  await access(resolve(target, 'slidev/index.html'))
  const { decks } = JSON.parse(await readFile(new URL('../docs/two_hour_manifest.json', import.meta.url), 'utf8'))
  const conceptSlides = Object.fromEntries(Object.values(decks).flat().map(({ concept }, index) => [concept, index + 2]))
  const intro = { first: 2, count: decks.intro.length }
  const course = { first: 2 + intro.count, count: decks.vision_ai_course.length }
  const supplements = { 'task-check': conceptSlides['task-model-data'], 'kernel-check': conceptSlides.sharing,
    'split-check': conceptSlides.leakage, 'evaluation-concept': conceptSlides.threshold }
  const pages = {
    'index.html': { first: 1 },
    'intro.html': intro,
    'vision_ai_course.html': course,
    'cnn.html': { first: conceptSlides['cnn-why'] },
    'docs/index.html': { first: 1, hashFirst: intro.first, count: intro.count },
    'docs/intro.html': intro,
    'docs/vision_ai_course.html': course,
    'learning/index.html': { first: 1, concepts: { ...conceptSlides, ...supplements } },
    'learning/activities.html': { first: 1, concepts: supplements },
  }
  await Promise.all(Object.entries(pages).map(async ([page, route]) => {
    const file = resolve(target, page)
    const path = page.includes('/') ? '../slidev/#/' : './slidev/#/'
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, redirectPage(path, route), 'utf8')
  }))
}
