import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const read=(name,enc)=>readFileSync(new URL('../'+name,import.meta.url),enc)
test('P34 keeps its worksheet and exposes all 13 scenes as native deck advances',()=>{
 const p34=read('units/D.md','utf8').split('lectureNumber: P34')[1].split('lectureNumber: P35')[0]
 assert.match(p34,/^clicks: 13$/m);assert.match(p34,/<WindowLab mode="pool"/);assert.match(p34,/<CnnAppleWalk/);assert.doesNotMatch(p34,/<iframe|<button/i)
})
test('original v15 source data and images are byte-identical',()=>{
 const hashes={"photo.png": "88ce6aa1a81b3bf76ff7cbab3b6cbc422fe9a49d030b7d3cd5112ab96b081c11", "model.json": "5864bbb99d22162819f1627085682e2662b8e04e9debddfe681d7560bdc1141c", "input.png": "5ef31f040ee35c663bc868b2253212d3759cbe110ebe6e8a88c5e5e440cb19a4"}
 for(const [name,sha] of Object.entries(hashes))assert.equal(createHash('sha256').update(read('figures/cnn-apple/'+name)).digest('hex'),sha)
})
