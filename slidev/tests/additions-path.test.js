import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('retired desk examples remain available to authors, outside the regular inspection lesson', () => {
 const source=read('components/VisionTaskModes.vue')
 assert.match(source,/<NetworkDiagram mode="backbone"/)
 for (const mode of ['classify','question','edit']) assert.match(source, new RegExp('id: .'+mode))
 assert.match(source,/data-task-mode/)
 assert.match(source,/컵 옆에 뭐가 있어/)
 assert.match(source,/컵을 파랗게 바꿔줘/)
 assert.match(source,/실제.*아닙니다/)
 const p36=read('units/D.md').split('lectureNumber: P36')[1]
 assert.doesNotMatch(p36, /<VisionTaskModes|clicks: [1-9]|컵/)
 assert.match(p36, /<BackboneConclusion/)
 assert.match(p36,/정상 3 &gt; 불량 1|정상 3 > 불량 1/)
})
test('the same desk scene preserves spoon/cup geometry while changing only the cup tint', () => {
 const source=read('components/DeskScene.vue')
 assert.match(source, /:data-cup-color="blue \? .blue. : .cream./)
 assert.match(source,/data-spoon/)
 assert.doesNotMatch(source,/v-if=/)
})
test('integrated deck appends unit I and keeps core plus 18 minutes', async () => {
 const data=await import('../lesson/course.js')
 assert.deepEqual(data.courseUnits.slice(0,7).map(x=>x.minutes),[15,16,16,25,20,19,9])
 assert.deepEqual([data.coreMinutes,data.supplementMinutes,data.totalMinutes],[120,18,138])
 assert.equal(data.courseUnits.at(-1).first,56)
 assert.equal(data.courseUnits.at(-1).last,59)
 assert.match(read('slides.md'), /^duration: 138min$/m)
 assert.match(read('slides.md'), /^src: .\/units\/I.md$/m)
})
