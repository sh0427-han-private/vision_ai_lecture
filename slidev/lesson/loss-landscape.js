import { oneWeightTrace } from './weight-trace.js'
const t=oneWeightTrace()
export const loss=(w,b)=>(t.input*w+b-t.target)**2
export function project(w,b,z=loss(w,b)){ return [100+162*w+58*(b+.85),318-44*(b+.85)-17.5*z] }
export const path=Array.from({length:4}).reduce((out,_,i)=>{
 const p=out[i-1];const w=p?p.w-t.rate*2*(t.input*p.w-t.target)*t.input:t.before.weight
 return [...out,{w,b:0,l:loss(w,0)}]
},[])
const lo=-3.2,hi=2.9,bm=-.8,bx=.8
const at=(r,b)=>project((t.target-b+r)/t.input,b,r*r)
const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n)
export const pts=points=>points.map(v=>v.join(',')).join(' ')
const R=seq(lo,hi,29), B=seq(bm,bx,12)
export const faces=B.slice(0,-1).flatMap((_,jj)=>{
 const j=B.length-2-jj
 return R.slice(0,-1).map((r,i)=>{
  const mid=(r+R[i+1])/2,side=Math.abs(mid)/3.2,b=(B[j]+B[j+1])/2
  return {v:pts([at(r,B[j]),at(R[i+1],B[j]),at(R[i+1],B[j+1]),at(r,B[j+1])]),fill:'hsl('+Math.round(193+8*side)+' '+Math.round(29+13*side)+'% '+(91-15*side-4*(1-b)).toFixed(1)+'%)'}
 })
})
export const mesh=[...[-.8,-.4,.4,.8].map(b=>pts(seq(lo,hi,75).map(r=>at(r,b)))),...[-3.2,-2.4,-1.6,-.8,.8,1.6,2.4,2.9].map(r=>pts([at(r,bm),at(r,bx)]))]
export const slice=pts(seq(lo,hi,90).map(r=>at(r,0)))
export const floor=pts([at(0,bm),at(0,bx)])
export const base=pts([[0,-.85],[3.85,-.85],[3.85,.85],[0,.85]].map(([w,b])=>project(w,b,0)))
