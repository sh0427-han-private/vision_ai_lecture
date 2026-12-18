import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = s => readFileSync(new URL(s,import.meta.url),'utf8')
test('the neuron diagram separates data inputs from the constant bias and the threshold',()=>{
 const s=read('../components/GateExample.vue')
 for(const k of ['data-perceptron-graph','data-gate-input','data-bias-edge','data-hard-threshold']) assert.ok(s.includes(k), k)
 assert.match(read('../units/C.md'),/퍼셉트론은.*예.*아니오/)
})
test('P36 keeps the worked example showing both original output equations',()=>{
 const s=read('../components/NetworkDiagram.vue')
 assert.match(s,/class="dense-example"/)
 assert.match(s,/v-for="row in rows"/)
 assert.match(s,/{{ row\.score }}/)
})
test('a single labelled sample produces a trough, the bias-zero slice follows true SGD iterates',async()=>{
 const {loss, path, project}=await import('../lesson/loss-landscape.js')
 assert.deepEqual([loss(.5,0),loss(2,0),loss(1,2),loss(3,-2)],[9,0,0,0])
 assert.deepEqual(path.map(p=>+p.w.toFixed(3)),[.5,1.7,1.94,1.988])
 assert.deepEqual(path.map(p=>+p.l.toFixed(6)),[9,.36,.0144,.000576])
 assert.ok(path.every(p=>p.b===0))
 const a=project(1,0,0);assert.ok(project(2,0,0)[0]>a[0]);assert.equal(project(2,0,0)[1],a[1])
 assert.ok(project(1,1,0)[1]<a[1]);assert.equal(project(1,0,1)[0],a[0]);assert.ok(project(1,0,1)[1]<a[1])
})
