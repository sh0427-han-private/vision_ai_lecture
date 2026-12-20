// Adapted from the original v15. Each mounted slide owns one renderer and model instance.
export function mountAppleWalk(host, modelText) {
const $=key=>host.querySelector('[data-part="'+key+'"]'),net=JSON.parse(modelText),stage=$('scan'),g=stage.getContext('2d',{alpha:false}),RED=matchMedia('(prefers-reduced-motion: reduce)');
const SCENE={Photo:0, Cues:1, RGB:2, Conv1:3, Relu1:4, Pool1:5, Conv2:6, Relu2:7, Pool2:8, Flat:9, FC:10, Result:11, Compare:12};
const chain=[{tag:'사진',kind:'photo',shape:net.input},{tag:'사람의 단서',kind:'cues',shape:net.input},{tag:'RGB 입력',kind:'image',shape:net.input},
 net.layers[0],{tag:'ReLU 1',kind:'relu',layer:net.layers[0],shape:net.layers[0].shape},net.layers[1],
 net.layers[2],{tag:'ReLU 2',kind:'relu',layer:net.layers[2],shape:net.layers[2].shape},net.layers[3],
 net.layers[4],net.layers[5],{tag:'결과',kind:'rank',shape:[net.top.length]},{tag:'입력 비교',name:'같은 사과 · 부분 수정 실험',kind:'comparison',shape:[32,32,3]}];
const C={navy:'#142f49',blue:'#145d98',dull:'#526d85',line:'#93b8d6',bg:'#f4f8fd',teal:'#106e63',gold:'#fff0a9'};
const wires=['#176ab2','#138578','#a45020','#7857b2'];
let step=0,old=0,began=0,tick=0,cells=0,total=0,elapsed=0,w,h,k,ox,oy,pixelRatio,mobile;
const minmax=(x,a=0,b=1)=>Math.min(Math.max(x,a),b),lerp=(a,b,t)=>a+(b-a)*t,smooth=x=>x*x*(3-2*x);
const bin=(enc,type=Uint8Array)=>new type(Uint8Array.from(atob(enc),c=>c.charCodeAt(0)).buffer);
const makeCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const shape=s=>s.map(x=>x.toLocaleString('en-US')).join(' × ');
const score=v=>v.toFixed(2).replace('-','−');
const ko={};
function heat(data,w,h){
 let c=makeCanvas(w,h),d=c.getContext('2d'),a=d.createImageData(w,h);
 for(let j=0;j<data.length;j++){
  let v=Math.sqrt(data[j]/255),q=v<.48?v/.48:(v-.48)/.52,l=v<.48?[9,35,55]:[37,151,157],r=v<.48?[37,151,157]:[255,235,133];
  for(let t=0;t<3;t++)a.data[j*4+t]=lerp(l[t],r[t],q);a.data[j*4+3]=255;
 }
 d.putImageData(a,0,0);return c;
}
function signedTile(data,w,h,peak){
 const c=makeCanvas(w,h),d=c.getContext('2d'),a=d.createImageData(w,h);
 const zero=[235,243,250], pos=[13,111,116],neg=[120,34,125];
 for(let j=0;j<data.length;j++){
  const t=Math.sqrt(minmax(Math.abs(data[j])/peak)), col=data[j]<0?neg:pos;
  for(let i=0;i<3;i++)a.data[4*j+i]=lerp(zero[i],col[i],t);
  a.data[4*j+3]=255;
 }
 d.putImageData(a,0,0);return c;
}
function signedLegend(x,y,w,peak){
 const p=g.createLinearGradient(x,y,x+w,y);p.addColorStop(0,'#78227d');p.addColorStop(.5,'#ebf3fa');p.addColorStop(1,'#0d6f74');
 round(x,y,w,8,3);g.fillStyle=p;g.fill();
 T(score(-peak),x,y+22,12,'#723070',720,'left');
 T('0',x+w/2,y+22,12,C.dull,720);
 T(score(peak),x+w,y+22,12,C.teal,720,'right');
}
function rgbTile(data,k){
 const c=makeCanvas(k,k),d=c.getContext('2d'),a=d.createImageData(k,k);
 for(let j=0;j<k*k;j++){for(let t=0;t<3;t++)a.data[j*4+t]=data[j*3+t];a.data[j*4+3]=255}
 d.putImageData(a,0,0);return c;
}
const from=o=>heat(bin(o.pixels),o.shape[1],o.shape[0]);
for(let L of net.layers){
 if(L.tiles)L.images=L.tiles.map(from);
 if(L.inputView)L.inImage=from(L.inputView);
 if(L.incoming){L.incoming.channelIds=L.incoming.channels;L.incoming.imgs=L.incoming.maps.map(from);}
 if(L.pool){let P=L.pool;P.beforeMap=from(P.inMap);P.afterMap=from(P.outMap);P.before=bin(P.inData,Float32Array);P.after=bin(P.outData,Float32Array);}
 if(L.flat){let F=L.flat;F.before=bin(F.beforeData,Float32Array);F.channels=[0,1,2,3];const size=F.inShape[1]*F.inShape[2];F.views=F.channels.map(ch=>heat(Uint8Array.from(F.before.subarray(ch*size,(ch+1)*size),x=>Math.round(255*minmax(x/F.peak))),F.inShape[2],F.inShape[1]));}
 if(L.convViews){
  let peak=0;
  for(const v of L.convViews){
   v.weightImage=rgbTile(bin(v.weightRGB),L.op.kernel);v.preData=bin(v.pre,Float32Array);v.postData=bin(v.post,Float32Array);
   for(const x of v.preData)peak=Math.max(peak,Math.abs(x));
  }
  L.reluScale=peak||1;
  L.preImages=L.convViews.map(v=>signedTile(v.preData,L.shape[1],L.shape[0],L.reluScale));
  L.afterImages=L.convViews.map(v=>signedTile(v.postData,L.shape[1],L.shape[0],L.reluScale));
  const ch=L.probe.channel,v=L.convViews[ch],n=L.shape[1],i0=L.probe.row*n+L.probe.col;
  let i1=0;
  for(let i=1;i<v.preData.length;i++)if(v.preData[i]>v.preData[i1])i1=i;
  L.reluExamples=[i0,i1].map(i=>({channel:ch,row:Math.floor(i/n),col:i%n,before:v.preData[i],after:v.postData[i]}));
 }
 if(L.vector)L.val=bin(L.vector,Float32Array);
 if(L.weights)L.rowWeights=L.weights.map(w=>bin(w,Float32Array));
}
const TRACE_COLOR='#146b40';
const precise=(v,n=5)=>v.toFixed(n).replace('-', '−');
const featureTrace=(()=>{
 const flat=chain[SCENE.Flat], fc=chain[SCENE.FC], index=flat.flat.cells[0].index;
 const i=fc.classes.indexOf('초록 사과'),w=fc.rowWeights[i],v=flat.val,value=v[index];
 const term=j=>({position:j+1,value:v[j],weight:w[j],term:v[j]*w[j]});
 const pick=[index,...fc.readout.terms.map(x=>x.i).filter(j=>j!==index).slice(0,2)];
 const terms=pick.map(term);
 let rest=0;
 for(let j=0;j<w.length;j++)if(!pick.includes(j))rest+=v[j]*w[j];
 return {i,index,position:index+1,value,terms,rest,bias:fc.biases[i],logit:fc.val[i],highlight:TRACE_COLOR};
})();
function markTrace(kind,more={}){
 const {position,value,highlight}=featureTrace;
 stage.dataset.trace=JSON.stringify({stage:kind,position,value,highlight,...more});
}
const rgbCanvases=[];
function T(s,x,y,size=19,color=C.navy,weight=650,dir='center',limit=1000){
 g.save();g.fillStyle=color;g.font=weight+' '+size+'px "Lecture Pretendard", sans-serif';g.textBaseline='middle';g.textAlign=dir;g.fillText(s,x,y,limit);g.restore();
}
function line(x,y,X,Y,col=C.line,lw=1.5,dash=[]){g.save();g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=lw;g.strokeStyle=col;g.setLineDash(dash);g.stroke();g.restore()}
function arrow(x,y,X,Y,col=C.blue,lw=2){
 line(x,y,X,Y,col,lw);let a=Math.atan2(Y-y,X-x);
 for(let d of [-.54,.54])line(X,Y,X-10*Math.cos(a+d),Y-10*Math.sin(a+d),col,lw);
}
function round(x,y,w,h,r=5){g.beginPath();g.roundRect(x,y,w,h,r)}
function point(x,y,r,col){g.save();g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.restore()}
function panel(im,x,y,s,angle=0,o={}){
 const a=Math.cos(angle),b=-.31*Math.sin(angle),depth=o.depth??3;
 g.save();g.translate(x,y);g.transform(a,b,0,1,0,0);
 round(-s/2+depth,-s/2+depth,s,s,5);g.fillStyle=o.edge||'#d7e9f9';g.shadowColor='#132a5340';g.shadowBlur=16*k;g.shadowOffsetY=8*k;g.fill();
 g.shadowColor='transparent';
 round(-s/2,-s/2,s,s,5);g.fillStyle=o.fill||'#edf5fc';g.fill();g.strokeStyle='#fff';g.lineWidth=2.8;g.stroke();
 g.save();g.clip();
 if(im){
  g.imageSmoothingEnabled=o.smooth??(im.width>76);
  if(o.count!==undefined){const cols=im.width,rows=im.height,b=Math.floor(o.count/cols),a=o.count%cols;
   g.beginPath();g.rect(-s/2,-s/2,s,b*s/rows+.0001);g.rect(-s/2,-s/2+b*s/rows,a*s/cols,s/rows);g.clip()}
  g.drawImage(im,-s/2,-s/2,s,s);
 }
 g.restore();
 if(Number.isInteger(o.count)&&o.count>0&&o.count<im.width*im.height){
  let j=o.count-1,X=-s/2+j%im.width*s/im.width,Y=-s/2+Math.floor(j/im.width)*s/im.height;
  g.strokeStyle=C.gold;g.lineWidth=1.25;g.strokeRect(X,Y,s/im.width,s/im.height);
 }
 if(o.win){
  let q=o.win,px=-s/2+q[0]*s,py=-s/2+q[1]*s,ww=q[2]*s,hh=q[3]*s;
  line(-s/2,py+hh/2,s/2,py+hh/2,'#b3ddec',.8,[3,4]);line(px+ww/2,-s/2,px+ww/2,s/2,'#b3ddec',.8,[3,4]);
  g.strokeStyle='#142842';g.lineWidth=3.2;g.strokeRect(px,py,ww,hh);g.strokeStyle=C.gold;g.lineWidth=1.6;g.strokeRect(px,py,ww,hh);
 }
 g.restore();
}
function fan(ims,x,y,s,dx,a=.63){
 for(let j=ims.length-1;j>=0;j--)panel(ims[j],x+(j-(ims.length-1)/2)*dx,y-(j-(ims.length-1)/2)*s*.08,s,a);
}
function weave(a,b,col,t,width=2){
 const dx=b[0]-a[0],dy=b[1]-a[1];
 const c=mobile?[a[0],a[1]+dy*.57]:[a[0]+dx*.53,a[1]];
 const d=mobile?[b[0],b[1]-dy*.58]:[b[0]-dx*.47,b[1]];
 g.save();g.beginPath();g.moveTo(...a);g.bezierCurveTo(...c,...d,...b);g.strokeStyle=col;g.globalAlpha=.42;g.lineWidth=width;g.stroke();g.restore();
 if(t>0&&t<1){
  const t0=1-t, px=t0*t0*t0*a[0]+3*t0*t0*t*c[0]+3*t0*t*t*d[0]+t*t*t*b[0],py=t0*t0*t0*a[1]+3*t0*t0*t*c[1]+3*t0*t*t*d[1]+t*t*t*b[1];
  point(px,py,3.9,col)
 }
}
function ramp(x,y,width,L){
 const c=g.createLinearGradient(x,y,x+width,y);c.addColorStop(0,'#092337');c.addColorStop(.48,'#25979d');c.addColorStop(1,'#ffeb85');
 round(x,y,width,7,3);g.fillStyle=c;g.fill();
 T('0',x,y+17,11,C.dull,590,'left');T(score(L.peak),x+width,y+17,11,C.dull,640,'right')
}
function world(){
 const dw=mobile?380:1280,dh=mobile?680:608;
 g.setTransform(pixelRatio,0,0,pixelRatio,0,0);g.fillStyle='#f4f8fc';g.fillRect(0,0,w,h);
 g.save();g.translate(ox,oy);g.scale(k,k);
 const grad=g.createRadialGradient(dw*.41,dh*.36,8,dw*.53,dh*.38,dw*.67);
 grad.addColorStop(0,'#fbfdff');grad.addColorStop(.72,'#e6f0fa');grad.addColorStop(1,'#d5e5f4');
 g.fillStyle=grad;g.fillRect(-ox/k,-oy/k,w/k,h/k);
 const horizon=dh*(mobile?.46:.52);
 g.save();g.globalAlpha=.32;
 for(let i=-9;i<=9;i++)line(dw*.51+(i*dw*.025),horizon,dw*.51+i*dw*.21,dh+.4*dh,'#bacee2',1);
 for(const q of [0,.11,.2,.33,.51,.76,.97])line(-250,horizon+(dh-horizon)*q,dw+250,horizon+(dh-horizon)*q,'#bfdaed',.9);
 g.restore();
}
function inputScene(flow=1){
 const a=mobile?[192,185,223]:[308,299,378], b=mobile?[192,459,163,52]:[921,298,257,89];
 const u=old<=SCENE.Cues?smooth(flow):1, cx=mobile?190:640,cy=mobile?340:306;
 panel($('photo'),lerp(cx,a[0],u),lerp(cy,a[1],u),lerp(mobile?256:463,a[2],u),.24*u);
 g.save();g.globalAlpha=u;fan(rgbCanvases,...b);g.restore();
 const y=mobile?338:302;
 if(mobile)arrow(192,315,192,360,C.blue,2.6);else arrow(551,302,672,302,C.blue,2.6);
 T('입력 이미지',a[0],a[1]+a[2]*.67,mobile?17:25,C.dull,720);
 T('빨강 · 초록 · 파랑',b[0],b[1]+b[2]*.70,mobile?17:24,C.dull,720);
 T('32 × 32 × 3',b[0],b[1]+b[2]*.70+(mobile?22:35),mobile?19:27,C.blue,800);
 T('사과 사진 한 장',mobile?190:640,mobile?37:55,mobile?24:40,C.navy,830)
}
function cellPosition(box, yaw, rows, cols, row, col){
 const [x,y,side]=box, dx=((col+.5)/cols-.5)*side, dy=((row+.5)/rows-.5)*side;
 return [x+Math.cos(yaw)*dx,y+dy-.31*Math.sin(yaw)*dx];
}
function cellOutline(box,yaw,rows,cols,row,col,stroke='#e1a419'){
 const [x,y,S]=box, sw=S/cols,sh=S/rows;
 g.save();g.translate(x,y);g.transform(Math.cos(yaw),-.31*Math.sin(yaw),0,1,0,0);
 const xx=-S/2+col*sw,yy=-S/2+row*sh;
 g.strokeStyle='#12324e';g.lineWidth=3.25;g.strokeRect(xx,yy,sw,sh);
 g.strokeStyle=stroke;g.lineWidth=1.75;g.strokeRect(xx,yy,sw,sh);g.restore();
}
function writeChip(text,x,y,w,color=C.blue,small=false){
 const height=small?19:33;
 round(x-w/2,y-height/2,w,height,7);g.fillStyle='#f7fbfe';g.fill();g.strokeStyle='#8fb8d2';g.lineWidth=1.2;g.stroke();
 T(text,x,y,small?11:16,color,825,'center',w-7);
}
function showConvWrite(L,t,count,origin,ends,side,yaw,info,detail) {
 const [rows,cols]=L.shape, [channel,row,col]=info;
 const value=L.convViews[channel].preData[row*cols+col];
 const box=[...ends[channel],side], pos=cellPosition(box,yaw,rows,cols,row,col);
 const active=t>.035&&t<.18, fly=smooth(minmax((t-.047)/.115)), trace=count===total||active;
 if(trace||count>0){
  if(trace&&!RED.matches){
   const dx=pos[0]-origin[0],dy=pos[1]-origin[1];
   const p1=mobile?[origin[0],origin[1]+dy*.55]:[origin[0]+dx*.52,origin[1]];
   const p2=mobile?[pos[0],pos[1]-dy*.43]:[pos[0]-dx*.34,pos[1]];
   g.save();g.beginPath();g.moveTo(...origin);g.bezierCurveTo(...p1,...p2,...pos);g.strokeStyle='#14603d';g.globalAlpha=.77;g.lineWidth=mobile?1.7:2.4;g.stroke();g.restore();
   if(active&&fly>0&&fly<1){
    const v=1-fly, mix=(a,b,c,d)=>v*v*v*a+3*v*v*fly*b+3*v*fly*fly*c+fly*fly*fly*d;
    const x=mix(origin[0],p1[0],p2[0],pos[0]),y=mix(origin[1],p1[1],p2[1],pos[1]);
    writeChip(score(value),x,y, mobile?44:62,'#14603d',mobile);
   }
  }
  if(!active||fly>.82||RED.matches)cellOutline(box,yaw,rows,cols,row,col,trace?'#ffda53':'#f7eda2');
 }
 if(t<.18&&fly>.82){
  for(let i=0;i<ends.length;i++){
   const [x,y]=ends[i],sw=side/cols,sh=side/rows;
   g.save();g.translate(x,y);g.transform(Math.cos(yaw),-.31*Math.sin(yaw),0,1,0,0);
   g.imageSmoothingEnabled=false;
   g.drawImage(L.preImages[i],col,row,1,1,-side/2+col*sw,-side/2+row*sh,sw,sh);g.restore();
  }
 }
 if(detail&&!mobile)writeChip(detail,560,82,262,C.navy);
 stage.dataset.convWindow=JSON.stringify({phase:active?'writing':count===total?'complete':'scan',kernel:L.op.kernel,filter:channel,row,col,output:[value],position:pos});
}
function convScene(t,count){
 const L=chain[step],op=L.op,[rows,cols]=L.shape,[ir,ic]=L.inShape,initial=step===SCENE.Conv1;
 const inPos=mobile?[189,176,154]:[247,296,330], kernelN=mobile?33:61;
 const outputs=mobile?[[101,393],[277,393],[101,565],[277,565]]:[[850,188],[1099,188],[850,415],[1099,415]];
 const mapS=mobile?100:159, angle=mobile?.18:.39, kernelCol=mobile?null:566;
 const branchY=mobile?null:[126,239,352,465], centers=mobile?[[107,299],[274,299],[107,486],[274,486]]:branchY.map(y=>[kernelCol,y]);
 const hub=mobile?[189,267]:[446,298];
 const j=minmax(count-1,0,total-1),r=Math.floor(j/cols),c=j%cols;
 const probe=L.probe, sample=t<.18||count===total;
 const finish=sample?1:0, sr=sample?probe.row:r,sc=sample?probe.col:c;
 const win=[(sc*op.stride-op.pad)/ic,(sr*op.stride-op.pad)/ir,op.kernel/ic,op.kernel/ir];
 const pulse=count===total||stage.dataset.state==='idle' ? 0 : (count%17)/17;
 const travel=old===0&&t<.12?smooth(t/.12):1;
 const lx=lerp(mobile?192:308,inPos[0],travel), lastY=inPos[1], sz=lerp(mobile?223:378,inPos[2],travel);
 if(!mobile){
  T(initial?'같은 위치를 네 필터가 함께 봅니다':'이 층에서도 여러 필터가 동시에 읽습니다',640,41,36,C.navy,820);
 }else T('한 위치, 서로 다른 필터 네 개',190,28,23,C.navy,820);
 if(mobile)weave([189,253],hub,'#4a78a0',pulse,1.6);
 else weave([413,296],hub,'#4a78a0',pulse,2.5);
 for(let i=0;i<4;i++){
  let a=centers[i],b=outputs[i];
  if(!mobile){
   weave(hub,[a[0]-kernelN*.55,a[1]],wires[i],pulse,2.2);
   weave([a[0]+kernelN*.55,a[1]],[b[0]-mapS*.48,b[1]],wires[i],pulse,2.2);
  }else{
   if(i<2)weave(hub,[a[0],a[1]-19],wires[i],pulse,1.6);
   else{
    const bend=[i===2?33:347,335];
    weave(hub,bend,wires[i],pulse,1.45);
    weave(bend,[a[0]-13,a[1]-11],wires[i],pulse,1.7);
   }
   weave([a[0],a[1]+19],[b[0],b[1]-mapS*.53],wires[i],pulse,1.7);
  }
 }
 point(...hub,mobile?4:7,'#145e93');
 panel(initial?$('apple'):L.inImage,lx,lastY,sz,mobile?.08:.29,{win,smooth:false,edge:'#d6e2eb'});
 if(mobile){
  T(initial?'입력 이미지':'앞 층 채널 '+(L.inChannel+1)+'번',189,85,14,C.dull,720);
  T('3×3 창 → 필터당 한 칸',189,62,15,C.blue,810);
 }else{
  T(initial?'입력 이미지':'앞 층의 채널 '+(L.inChannel+1)+'번 표시',247,490,21,C.dull,740);
  T(shape(L.inShape),247,521,24,C.blue,810);
  T(op.kernel+' × '+op.kernel+' × '+op.cin+' 필터',548,543,21,C.blue,780);
 }
 const seen=[];for(let i=0;i<4;i++){
  const a=centers[i],b=outputs[i],v=L.convViews[i];
  panel(v.weightImage,...a,kernelN,.42,{edge:wires[i],smooth:false});
  const paint={count,edge:wires[i],smooth:false,fill:'#e2edf7',win:finish===1&&count===total?[probe.col/cols,probe.row/rows,1/cols,1/rows]:null};
  panel(L.preImages[i],...b,mapS,angle,paint);seen.push(paint.count);
  let title='필터 '+(v.channel+1), ii=finish===1?probe.row*cols+probe.col:j, vv=count?score(v.preData[ii]):'—';
  if(mobile){
   T(title,a[0]+23,a[1]+2,13,wires[i],780,'left',70);
   T(vv,b[0],b[1]+mapS*.53+13,14,C.navy,790);
  }else{
   T(title,a[0],a[1]+48,16,wires[i],780);
   T('채널 '+(v.channel+1)+' · '+vv,b[0],b[1]+mapS*.64,18,C.navy,790);
  }
 }
 if(initial){
  const vx=mobile?42:355,vy=mobile?184:530, side=mobile?45:67,RR=finish===1?probe.row:r,CC=finish===1?probe.col:c;
  const idx=RR*cols+CC, channel=probe.channel, one=L.convViews[channel],raw=one.preData[idx];
  const a=$('apple'),ex=Math.max(0,CC-1),ey=Math.max(0,RR-1),lx=Math.min(32,CC+2),ly=Math.min(32,RR+2);
  g.save();g.imageSmoothingEnabled=false;g.fillStyle='#142d47';g.fillRect(vx-side/2,vy-side/2,side,side);
  g.drawImage(a,ex,ey,lx-ex,ly-ey,vx-side/2+(ex-(CC-1))*side/3,vy-side/2+(ey-(RR-1))*side/3,(lx-ex)*side/3,(ly-ey)*side/3);
  for(let z=1;z<3;z++){line(vx-side/2+z*side/3,vy-side/2,vx-side/2+z*side/3,vy+side/2,'#d8e8f1',.8);line(vx-side/2,vy-side/2+z*side/3,vx+side/2,vy-side/2+z*side/3,'#d8e8f1',.8);}
  g.restore();
  if(mobile){
   T('3×3 확대',vx,vy+side*.6,11,C.dull,720);
   T('합성곱 예시',vx,vy+side*.6+36,11,C.dull,710);
   T(score(raw),vx,vy+side*.6+55,11,C.teal,820);
  }else{
   T('3 × 3 창 확대',vx,vy+side*.62,13,C.dull,720);
   T('필터 '+(channel+1)+' · 합성곱 값 '+score(raw),347,600,16,C.teal,820);
  }
 }
 if(sample){
  for(let i=0;i<outputs.length;i++){
   if(i===probe.channel||t<.16)continue;
   cellOutline([...outputs[i],mapS],angle,rows,cols,sr,sc);
  }
 }
 const filter=probe.channel;
 showConvWrite(L,t,count,centers[filter],outputs,mapS,angle,[filter,sr,sc],'3×3 창 → 필터당 한 칸');

 stage.dataset.filled=JSON.stringify(seen);
 if(mobile){
  T(t<.18?'한 위치를 시범으로 계산':count.toLocaleString('en-US')+' / '+total.toLocaleString('en-US')+'칸 · 출력 4채널',190,657,14,C.blue,780);

 }else{
  T('출력 '+L.shape[0]+' × '+L.shape[1]+' × '+L.shape[2],972,549,21,C.blue,800);
  T(count.toLocaleString('en-US')+' / '+total.toLocaleString('en-US')+'칸 · 모두 같은 위치',972,581,16,C.dull,660);
  signedLegend(491,570,114,L.reluScale);
 }
}
function conv2Rack(t,count){
 const L=chain[SCENE.Conv2],A=L.incoming,op=L.op, cols=L.shape[1], rows=L.shape[0];
 const j=minmax(count-1,0,cols*rows-1),sample=t<.18||count===total;
 const r=sample?L.probe.row:Math.floor(j/cols),c=sample?L.probe.col:j%cols;
 const win=[(c*op.stride-op.pad)/L.inShape[1],(r*op.stride-op.pad)/L.inShape[0],op.kernel/L.inShape[1],op.kernel/L.inShape[0]];
 const hands=mobile?[[114,148],[183,139],[252,130],[321,121]]:[[253,310],[320,297],[387,284],[454,271]];
 const hub=mobile?[190,228]:[556,288], photo=mobile?[39,160,58]:[106,318,142], inset=mobile?55:112;
 const cell=mobile?65:100, drift=smooth(minmax(t/.125));
 const slots=L.images.map((_,i)=>{
  const y=Math.floor(i/4),x=i%4;
  return mobile?[66+x*82,320+y*86]:[700+x*137+y*10,147+y*109-x*6];
 });
 const pulse=count===total||stage.dataset.state==='idle'?0:((count%27)+.6)/27;
 if(mobile){
  T('사진 한 장 → 4장 → 16장',190,30,20,C.navy,820);
  T('앞 층의 4채널 · Pool 1을 지난 뒤',213,71,14,C.dull,690);
  T('4개 채널 전부 → 각 필터',190,206,15,C.blue,825);
  T('3 × 3 × 4 필터',190,245,14,C.blue,680);
  T('필터당 한 칸 · 출력 16장',190,271,14,C.teal,810);
 }else{
  T('사진 한 장 → 4장 → 16장',640,47,34,C.navy,820);
  T('사진 한 장',106,432,21,C.navy,800);
  T('앞 층의 4채널 · Pool 1을 지난 뒤',344,416,19,C.blue,795);
  T('입력 16 × 16 × 4',344,444,21,C.dull,690);
  T('16개 필터 · 16개 특징 맵',969,565,22,C.teal,830);
  T('출력 16 × 16 × 16',969,591,21,C.blue,730);
 }
 // The four illustrated paths converge on a shared full-channel input, not quartets.
 if(mobile)weave([70,160],[86,156],C.blue,pulse,1.6);
 else weave([181,317],[199,307],C.blue,pulse,2.05);
 for(let i=0;i<4;i++){
  const a=hands[i], end=mobile?[a[0],a[1]+inset*.54]:[a[0]+inset*.33,a[1]];
  weave(end,hub,wires[i],pulse,1.95)
 }
 for(let i=0;i<4;i++){
  const mid=slots[i*4], a=mobile?[mid[0]-cell*.44,mid[1]-cell*.49-12]:[mid[0]-cell*.58,mid[1]];
  weave(hub,a,'#3b80aa',pulse,1.55);
  for(let q=0;q<4;q++){
   const b=slots[4*i+q], d=mobile?[b[0],b[1]-cell*.57]:[b[0]-cell*.44,b[1]];
   weave(a,d,'#5590b7',pulse,1.15)
  }
 }
 // Scroll the exact four pooled stack planes into position when entering Conv2.

 panel($('photo'),...photo,.22,{edge:'#b2cddb',smooth:true});
 for(let i=3;i>=0;i--){
  const a=hands[i], x=lerp(mobile?183:328,a[0],drift), y=lerp(a[1]+(mobile?10:24),a[1],drift),n=A.channelIds[i]+1;
  const tilt=mobile?.25:.56;
  panel(A.imgs[i],x,y,inset,tilt,{edge:wires[i],win,smooth:false});
  T('채널 '+n,a[0],a[1]+inset*(mobile?.70:.72),mobile?11:14,wires[i],780);
 }
 point(...hub,mobile?5:7,C.blue);
 if(!mobile){
  T('4개 채널 전부',hub[0],365,17,C.blue,830);
  T('각 필터에 함께 입력',hub[0],391,15,C.dull,710);
  T('3 × 3 × 4 필터',hub[0],449,16,C.blue,770);
  T('같은 위치 · '+count.toLocaleString('en-US')+' / '+total.toLocaleString('en-US')+'칸',347,548,20,C.dull,720);
  signedLegend(219,576,255,L.reluScale);
 }else{
  T('같은 위치 · '+count.toLocaleString('en-US')+' / '+total.toLocaleString('en-US')+'칸',190,638,15,C.dull,700);
  T('16 × 16 × 4 → 16 × 16 × 16',190,664,14,C.blue,810);
 }
 const visible=[];
 for(let i=0;i<L.images.length;i++){
  const a=slots[i], alpha=.50+.50*drift, number=L.convViews[i].channel+1, paint={count,edge:'#88b5d0',smooth:false,fill:'#e1edf7',depth:mobile?2:3};
  g.save();g.globalAlpha=alpha;panel(L.preImages[i],...a,cell,mobile?.15:.35,paint);g.restore();
  if(mobile)T(String(number),a[0],a[1]+cell*.62,10,C.dull,730);
  else{
   round(a[0]-16,a[1]+cell*.29,32,16,5);g.fillStyle='#0d253be6';g.fill();
   T(String(number),a[0],a[1]+cell*.29+8,10,'#e5f2f7',740);
  }
  visible.push(paint.count);
 }
 const picked=L.probe.channel;
 if(sample&&t>.16)for(let i=0;i<slots.length;i++){
  if(i!==picked)cellOutline([...slots[i],cell],mobile?.15:.35,rows,cols,r,c);
 }
 showConvWrite(L,t,count,hub,slots,cell,mobile?.15:.35,[picked,r,c],null);
 if(!mobile)T('3×3 창 → 필터당 한 칸',961,77,18,C.teal,810);
 stage.dataset.filled=JSON.stringify(visible);stage.dataset.rackMaps=String(L.images.length);
 stage.dataset.carryMaps=String(A.imgs.length);stage.dataset.rackChannels=JSON.stringify(L.channels);
}
function vec(L,x,y,width,height,traceIndex){
 const f=L.val,abs=Math.max(.0001,...Array.from(f,Math.abs)),take=Math.min(f.length,mobile?88:164),sp=width/take;
 let tracedX;
 round(x,y,width,height,11);g.fillStyle='#dcebfa';g.fill();
 line(x,y+height/2,x+width,y+height/2,'#8aaac5',.8);
 for(let i=0;i<take;i++){
  const j=traceIndex??L.readout?.index,jj=(j!==undefined&&i===Math.floor(j*take/f.length))?j:Math.floor(i*f.length/take),
   v=f[jj],bar=Math.max(0,Math.abs(v)/abs*height*.48);
  g.fillStyle=jj===j?TRACE_COLOR:v<0?'#a7541e':'#247699';
  g.fillRect(x+i*sp,y+height/2-(v>0?bar:0),jj===j?Math.max(3,sp):Math.max(1.1,sp-.45),bar);
  if(jj===traceIndex){
   tracedX=x+i*sp+Math.max(3,sp)*.5;
   const dotY=y+height/2-(v>0?bar:0)-3;
   point(tracedX,dotY,4.5,'#fff');point(tracedX,dotY,2.9,TRACE_COLOR);
  }
 }
 return tracedX;
}
function compose(L,x,y,s){
 if(L.kind==='image')panel($('apple'),x,y,s*.76,.24);
 else if(L.images)fan(L.images,x,y,s*.55,s*.108,.62);
 else if(L.val)vec(L,x-s*.46,y-s*.22,s*.92,s*.44);
}
function detail(i,t){
 const R=chain[i],L=chain[i-1],x=mobile?190:291,dx=mobile?190:970,y=mobile?174:304,dy=mobile?491:304,s=mobile?235:430;
 const frac=smooth(t), xl=t<1&&old<i?lerp(dx,x,frac):x, yl=t<1&&old<i?lerp(dy,y,frac):y;
 const tx=t<1?lerp(dx+(mobile?0:113),dx,frac):dx, ty=t<1?lerp(dy+(mobile?72:0),dy,frac):dy;
 weave(mobile?[190,304]:[538,304],mobile?[190,382]:[732,304],C.blue,t,2.7);
 if(R.readout){
  const a=R.readout;
  if(!mobile){
   for(let j=-2;j<=2;j++)weave([528,304+j*18],[749,304],C.blue,t,1.3);
   T(a.networkIn.toLocaleString('en-US')+'개 값 × 가중치',640,225,20,C.blue,780);
   T('예시 출력 '+(a.index+1)+' · '+score(a.out),640,372,18,C.teal,760);
  }else{
   T(a.networkIn.toLocaleString('en-US')+'개 값 × 가중치',190,283,15,C.blue,780);
   T('예시 출력 '+(a.index+1)+' · '+score(a.out),190,388,15,C.teal,720);
  }
 }
 compose(L,xl,yl,s);g.save();g.globalAlpha=.35+.65*frac;compose(R,tx,ty,s);g.restore();
 T(R.name,mobile?190:640,mobile?44:55,mobile?23:36,C.navy,820);
 if(R.tag==='Flatten')T('순서만 바뀌고 값은 그대로',mobile?190:640,mobile?319:247,mobile?14:19,C.dull,700);
 if(R.tag.startsWith('Pool'))T('3 × 3에서 최댓값',mobile?190:640,mobile?318:247,mobile?15:22,C.blue,740);
 const labels=(o,X,Y)=>{
  T(o.tag,X,Y,mobile?16:20,C.dull,690);
  T(shape(o.shape),X,Y+(mobile?21:29),mobile?19:25,C.blue,800);
 };
 labels(L,x,y+(mobile?100:177));labels(R,dx,dy+(mobile?100:177));
}
function activatedColor(v,peak){
 const x=Math.sqrt(minmax(v/(peak||1))),t=x<.48?x/.48:(x-.48)/.52,
  a=x<.48?[9,35,55]:[37,151,157],b=x<.48?[37,151,157]:[255,235,133];
 return ['rgb('+a.map((z,i)=>Math.round(lerp(z,b[i],t))).join(',')+')',x>.75?C.navy:'#fff'];
}
function sampleCell(v,peak,x,y,s,edge,label=true){
 const col=activatedColor(v,peak);
 round(x-s/2,y-s/2,s,s,4);g.fillStyle=col[0];g.fill();g.strokeStyle=edge||'#e4edf6';g.lineWidth=edge?2.5:1.05;g.stroke();
 if(label)T(score(v),x,y,mobile?13:16,col[1],edge?840:650);
}
function poolNumberInk(v,peak){
 // The cell is filled opaquely with this exact RGB. Pick the stronger of white and black.
 const rgb=activatedColor(v,peak)[0].slice(4,-1).split(',').map(Number);
 const lin=rgb.map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
 const y=.2126*lin[0]+.7152*lin[1]+.0722*lin[2];
 return y+.05>=Math.sqrt(.05*1.05)?'#000':'#fff';
}
function poolScene(i,t){
 const P=chain[i].pool,m=mobile,N=P.outW*P.outH,W='#ffc84e',ch=P.channel+1;
 // Give the first and last windows time for arithmetic. All intermediate windows have equal dwell.
 const u=t<.15?t/.15:t>=.83?N-1+minmax((t-.83)/.14):1+(t-.15)/.68*(N-2);
 const idx=Math.min(N-1,Math.floor(u)),p=u-idx,r=Math.floor(idx/P.outW),c=idx%P.outW;
 const vs=Array.from({length:4},(_,j)=>P.before[(2*r+(j>>1))*P.inW+2*c+(j%2)]);
 const best=Math.max(...vs),winner=vs.indexOf(best),finished=p>=.55||t===1, written=idx+Number(finished),ties=vs.filter(v=>v===best).length;
 const A=m?[190,150,135]:[245,302,264],B=m?[190,517,135]:[1040,302,250],yaw=m?.08:.18;
 const xm=m?190:640,ym=m?328:300,half=m?132:181,hh=m?68:104;
 const cur=idx===0?'첫 창':idx===N-1?'마지막 창':'스캔 중';
 T('2 × 2 최대 풀링',xm,m?32:60,m?25:42,C.navy,840);
 T('한 채널에서 네 값을 읽고 한 칸만 씁니다',xm,m?61:108,m?15:23,C.dull,720);
 if(m){arrow(190,241,190,253,C.blue,1.35);arrow(190,403,190,425,C.blue,1.5);}
 else{arrow(393,302,444,302,C.blue,2);arrow(837,302,894,302,C.blue,2);}
 panel(P.beforeMap,...A,yaw,{smooth:false,win:[2*c/P.inW,2*r/P.inH,2/P.inW,2/P.inH]});
 panel(P.afterMap,...B,yaw,{count:written,smooth:false,fill:'#dae6f0'});
 cellOutline(B,yaw,P.outH,P.outW,r,c,finished?W:'#81acc9');
 round(xm-half,ym-hh,half*2,hh*2,15);g.fillStyle='#f9fcff';g.fill();g.lineWidth=1.4;g.strokeStyle='#a5c7db';g.stroke();
 T('MAX  ·  최댓값 선택',xm,ym-hh+(m?16:24),m?15:22,C.blue,820);
 let digits=2;while(digits<7&&vs.some(v=>v!==best&&v.toFixed(digits)===best.toFixed(digits)))digits++;
 const fmt=v=>v.toFixed(digits);
 const sz=m?(digits>3?43:35):54, gap=m?3:5, gx=xm-(m?45:65), gy=ym+(m?2:3),outX=xm+(m?64:86);
 for(let j=0;j<4;j++){
  const xx=gx+(j%2-.5)*(sz+gap),yy=gy+((j>>1)-.5)*(sz+gap);
  sampleCell(vs[j],P.peak,xx,yy,sz,j===winner?W:null,false);
  T(fmt(vs[j]),xx,yy,m?12:17,poolNumberInk(vs[j],P.peak),j===winner?820:660,'center',sz-2);
 }
 arrow(gx+sz+7,gy,outX-sz*.75,gy,C.teal,m?1.6:2.2);
 sampleCell(best,P.peak,outX,gy,sz*1.22,W,false);T(fmt(best),outX,gy,m?14:22,poolNumberInk(best,P.peak),850,'center',sz*1.22-3);
 T(ties>1?'최댓값이 같아도 한 칸만 기록':'선택한 값 → 출력 한 칸',xm,ym+hh-(m?8:13),m?11:15,C.dull,640);
 if((idx===0||idx===N-1)&&p>.20&&p<.55&&!RED.matches){const v=smooth(minmax((p-.20)/.35)),end=cellPosition(B,yaw,P.outH,P.outW,r,c),x=lerp(outX+(m?0:sz*.63),end[0],v),y=lerp(gy+(m?sz*.63:0),end[1],v);point(x,y,m?6:9,C.gold);point(x,y,m?3:5,C.teal);}
 T('입력  '+P.inH+' × '+P.inW+'    ·    채널 '+ch,A[0],m?229:482,m?13:22,C.dull,750);
 T('출력  '+P.outH+' × '+P.outW+'    ·    채널 '+ch,B[0],m?604:482,m?15:22,C.blue,800);
 T(cur+'   '+(r+1)+'행 '+(c+1)+'열    ·    '+written+' / '+N+'칸 기록',xm,m?633:532,m?15:22,C.teal,815);
 const barW=m?248:398,barY=m?652:555;round(xm-barW/2,barY,barW,5,2);g.fillStyle='#cbdce9';g.fill();if(written){round(xm-barW/2,barY,barW*written/N,5,2);g.fillStyle=C.teal;g.fill();}
 if(!m)T('두 칸씩 이동 · 다음 줄은 왼쪽에서 시작',xm,149,18,C.dull,700);
 stage.dataset.poolDisplayed=String(written);stage.dataset.poolCoord=JSON.stringify([r,c]);stage.dataset.poolMax=String(best);
 stage.dataset.poolFlow=JSON.stringify({index:idx,row:r,col:c,written,total:N,kernel:2,stride:2,values:vs,winner,output:[best],ties});
}
function mapFlat(L,mapIndex,x,y,s){
 // Square grid used to make CHW row order unambiguous; offset cards provide depth.
 const j=mapIndex, off=mobile?5:7;
 round(x-s/2+2*off,y-s/2+2*off,s,s,6);g.fillStyle='#bed7e9';g.fill();
 round(x-s/2+off,y-s/2+off,s,s,6);g.fillStyle='#d6e7f2';g.fill();
 panel(L.views[j],x,y,s,0,{edge:'#79bfc7',smooth:false});
 for(let k=1;k<L.inShape[2];k++){
  line(x-s/2+k*s/L.inShape[2],y-s/2,x-s/2+k*s/L.inShape[2],y+s/2,'#badcec82',.6);
  line(x-s/2,y-s/2+k*s/L.inShape[2],x+s/2,y-s/2+k*s/L.inShape[2],'#badcec82',.6);
 }
}
function flatScene(i,t){
 const L=chain[i], F=L.flat, start=F.channels[0]*64, count=F.channels.length*64;
 const origin=mobile?[[104,188],[275,188],[104,310],[275,310]]:[[220,244],[500,244],[780,244],[1060,244]];
 const side=mobile?79:175, spread=mobile?337:1050,left=mobile?21.5:115,y=mobile?500:466;
 const pitch=spread/count, src=side/8, height=mobile?20:29, elapsed=minmax((t-.09)/.83);
 const focus=featureTrace.position, green=TRACE_COLOR, ox=left+(featureTrace.index-start+.5)*pitch;
 if(mobile){
  T('특징 맵을 한 줄로 펼칩니다',190,40,24,C.navy,830);
  T('16채널 × 8 × 8 = 1,024개',190,84,18,C.blue,810);
  T('첫 4개 채널에서 256개 값을 차례로 이동',190,119,14,C.dull,730);
  
  
  
 }else{
  T('특징 맵을 한 줄로 펼칩니다',640,49,40,C.navy,830);
  T('16채널 × 8 × 8 = 1,024개 · 첫 4개 채널의 256개 값을 차례로 이동',640,102,24,C.blue,790);
  
  
  
 }
 F.channels.forEach((ch,j)=>{
  const [x,Y]=origin[j];mapFlat(F,j,x,Y,side);
  T('채널 '+(ch+1)+'번 · 8 × 8',x,Y-side/2-(mobile?12:17),mobile?13:18,C.blue,800);
 });
 const dashes=mobile?13:60;
 
 line(left+spread+4,y,left+spread+dashes,y,'#7b9aae',2,[3,4]);
 round(left-2,y-height/2-2,spread+4,height+4,4);g.fillStyle='#d8e7f1';g.fill();
 for(let j=1;j<=3;j++)line(left+spread*j/4,y-height*.78,left+spread*j/4,y+height*.79,C.navy,1.6);
 const entries=[];let placed=0;
 for(let j=0;j<count;j++){
  const index=start+j,value=L.val[index], map=Math.floor(j/64), r=Math.floor((j%64)/8), c=j%8;
  const sx=origin[map][0]+(c-3.5)*src,sy=origin[map][1]+(r-3.5)*src;
  const x=left+(j+.5)*pitch, walk=smooth(minmax((elapsed-.80*j/(count-1))/.20));
  const chosen=index===featureTrace.index, col=activatedColor(value,F.peak)[0];
  if(walk>0){
   const clear=RED.matches?1:walk;
   g.save();g.globalAlpha=clear*.94;g.fillStyle='#dce9f4';g.fillRect(sx-src*.46,sy-src*.46,src*.92,src*.92);g.restore();
  }
  if(walk===1||(RED.matches&&walk>.5)){
   g.fillStyle=col;g.fillRect(x-pitch*.47,y-height*.5,pitch*.94,height);placed++;
   entries.push({index,value,x,y});
  }else if(walk>0&&!RED.matches){
   const X=lerp(sx,x,walk),Y=lerp(sy,y,walk)-Math.sin(Math.PI*walk)*(mobile?15:42), factor=lerp(src*.9,pitch*.93,walk);
   g.save();g.globalAlpha=.79;round(X-factor/2,Y-lerp(src,height,walk)*.47,factor,lerp(src,height,walk)*.94,2);
   g.fillStyle=col;g.fill();if(chosen){g.strokeStyle=green;g.lineWidth=2.6;g.stroke();}g.restore();
  }else if(chosen){
   g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(sx-src/2,sy-src/2,src,src);
   g.strokeStyle=green;g.lineWidth=2.4;g.strokeRect(sx-src/2,sy-src/2,src,src);
  }
 }
 if(entries.some(o=>o.index===featureTrace.index)){
  g.strokeStyle=green;g.lineWidth=mobile?1.9:2.7;g.strokeRect(ox-Math.max(2.6,pitch/2),y-height*.57,Math.max(5.2,pitch),height*1.14);
  line(ox,y+height*.6,ox,y+height*.97,green,1.8);
  T(String(focus),ox,y+height*1.38,mobile?12:16,green,840);
 }
 T(String(start+1),left+1,y+height*1.38,mobile?11:14,C.dull,690,'left');
 T(String(start+count),left+spread-1,y+height*1.38,mobile?11:14,C.dull,690,'right');
 if(mobile){
  T('한 줄 벡터 · '+placed+' / 256개 펼침',190,551,16,C.blue,800);
  T('오른쪽 점선: 나머지 768개',190,576,12,C.dull,720);
  T('벡터 '+focus+'번째로 이동 · 값 '+precise(featureTrace.value),190,602,16,green,810);
  T('실제 1,024개 전부가 다음 층으로 갑니다',190,632,14,C.blue,760);
 }else{
  T('한 줄 벡터 · '+placed+' / 256개 펼침',640,520,20,C.blue,790);
  T('오른쪽 점선: 나머지 768개 · 실제 1,024개 전부를 다음 층에 전달',640,550,17,C.dull,720);
  T('채널 3 · 8행 6열 → 벡터 '+focus+'번째 · 같은 값 '+precise(featureTrace.value),640,584,22,green,820);
 }
 stage.dataset.flatDisplayed=String(placed);
 stage.dataset.flatFlow=JSON.stringify({placed,total:L.val.length,channels:F.channels,line:entries});
 markTrace('flatten');
}
/* Exact sums over consecutive entries of the one-dimensional vector. The graph samples nodes, not products. */
const denseAnimation=(()=>{
 const v=chain[SCENE.Flat].val, L=chain[SCENE.FC], B=64, groups=v.length/B;
 const contribution=[],prefix=[[0,0,0]];let peak=0;
 for(let i=0;i<v.length;i++)peak=Math.max(peak,v[i]);
 for(let b=0;b<groups;b++){
  const delta=[0,0,0];for(let i=b*B;i<(b+1)*B;i++)for(let j=0;j<3;j++)delta[j]+=v[i]*L.rowWeights[j][i];
  contribution.push(delta);prefix.push(delta.map((x,j)=>x+prefix[b][j]));
 }
 return {v,L,B,groups,peak,contribution,prefix};
})();
function fcScene(t){
 const {v,L,B,groups,peak,contribution,prefix}=denseAnimation,m=mobile,mid=m?190:640;
 const f=RED.matches?1:t, pos=minmax((f-.065)/.775)*groups, done=Math.min(groups,Math.floor(pos)),count=done*B;
 const a=f>=.065&&done<groups?done:null, phase=pos%1, bias=f>=.945;
 const sums=prefix[done].map((z,j)=>z+(bias?L.biases[j]:0)), delta=a===null?[0,0,0]:contribution[a];
 const cols=['#186541','#934435','#795a17'], signed=x=>x<0?'−'+Math.abs(x).toFixed(4):'+'+x.toFixed(4),fmt=x=>Math.abs(x)<.00005?'0.0000':precise(x,4);
 const txt=(s,x,y,size,col=C.navy,w=730,dir='center',lim=1200)=>T(s,x,y,size,col,w,dir,lim);
 const card=(x,y,w,h,fill,edge,r=9)=>{round(x,y,w,h,r);g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.lineWidth=1.3;g.stroke()};
 txt('완전연결층 · 1,024개에서 점수 3개로',mid,m?30:43,m?20:36,C.navy,850);
 txt('같은 입력도 세 클래스에서 서로 다른 가중치로 곱해 더합니다.',mid,m?63:82,m?13.5:20,C.dull,700);
 // A one-dimensional vector, seen edge-on vertically so all three connections from each shown neuron remain legible.
 const boxX=m?249:824, boxW=m?118:314, boxH=m?57:65, ys=m?[179,262,345]:[187,298,409];
 const nx=m?79:277, y0=m?150:157, y1=m?371:427, nodeR=m?3.5:5.6;
 const headX=m?79:272, ty=m?96:119, subY=m?120:142;
 txt('Flatten · 한 줄',headX,ty,m?15.5:22,C.blue,810);
 txt('입력 번호',nx-(m?12:15),subY,m?11:14,C.dull,700,'right');
 txt(bias?'편향을 더한 FC 점수':'세 클래스의 누적 점수',boxX+boxW/2,ty,m?13:21,C.navy,810);
 const activity=a!==null,traceIndex=featureTrace.index;
 // One real, ordered value per block of 64; include the first, last and previously followed scalar.
 const neurons=Array.from({length:groups},(_,b)=>{const index=b===groups-1?v.length-1:b===Math.floor(traceIndex/B)?traceIndex:b*B;
  return {index,x:nx,y:lerp(y0,y1,b/(groups-1)),value:v[index],b};});
 const edges=[];
 for(const n of neurons){
  for(let j=0;j<3;j++){
   const ex=boxX-4,ey=ys[j];edges.push([n.index,j,n.x,n.y,ex,ey]);
   line(n.x,n.y,ex,ey,'#9eafb9',m?.85:1.18);
  }
 }
 // Give the individual wires their own arrowheads, staggered near the input to limit crowding.
 function tip(x,y,xx,yy,u,sz,col,lw){
  const ex=lerp(x,xx,u),ey=lerp(y,yy,u),angle=Math.atan2(yy-y,xx-x);
  for(const delta of [-.52,.52])line(ex,ey,ex-sz*Math.cos(angle+delta),ey-sz*Math.sin(angle+delta),col,lw);
 }
 for(const n of neurons){
  for(let j=0;j<3;j++)tip(n.x,n.y,boxX-4,ys[j],(m?.15:.16)+.032*j,m?3:4.5,'#7e929f',m?.8:1);
 }
 const activeNeuron=activity?neurons[a]:bias?neurons.find(n=>n.index===traceIndex):null;
 if(activeNeuron){
  const n=activeNeuron;
  for(let j=0;j<3;j++){
   const ex=boxX-4,ey=ys[j],col=cols[j];
   line(n.x,n.y,ex,ey,col,m?1.6:2.2);
   tip(n.x,n.y,ex,ey,.69,m?5:7,col,m?1.4:1.8);
   if(activity){
    const u=smooth(minmax((phase-.08)/.78));point(lerp(n.x,ex,u),lerp(n.y,ey,u),m?2.7:4,col);
   }
  }
 }
 for(const n of neurons){
  const active=n===activeNeuron;
  const fill=active?'#c2730e':n.b<done?'#1c7964':'#6c8495';
  point(n.x,n.y,nodeR+1.3,'#ffffff');point(n.x,n.y,nodeR,fill);
  const lab=String(n.index+1);
  txt(lab,n.x-(m?10:14),n.y,m?10.8:13.4,active?'#794501':C.dull,active?855:675,'right');
 }
 txt(m?'대표 16개 표시 · 실제 1,024개 모두 연결':'1,024개 중 대표 입력 16개만 표시 · 각 입력은 세 클래스에 모두 연결',mid,m?395:453,m?12.2:16.5,C.dull,720);
 for(let j=0;j<3;j++){
  const x=boxX,y=ys[j],col=cols[j];card(x,y-boxH/2,boxW,boxH,'#fbfdff',col,10);
  // Never put a probability bar in the logit diagram.
  if(m){
   txt(L.classes[j],x+10,y-12,12,col,790,'left');
   txt(fmt(sums[j]),x+boxW-9,y+8,17,C.navy,820,'right');
  }else{
   txt(L.classes[j],x+18,y-12,17,col,810,'left');txt(bias?'최종 점수':'지금까지 더한 값',x+18,y+14,14,C.dull,690,'left');txt(fmt(sums[j]),x+boxW-18,y,27,C.navy,820,'right');
  }
 }
 const y=m?415:477, x=m?13:108, bw=m?354:1022, bh=m?181:97;
 card(x,y,bw,bh,'#fafdff','#a6bfd0',12);
 const headline=activity?'#'+(count+1).toLocaleString('en-US')+'~'+(count+B).toLocaleString('en-US')+' · 이번 64개의 가중합':done===0?'출발 · 1,024개 모두 세 점수에 연결':bias?'완료 · 편향을 한 번씩 더한 점수 3개':'1,024개 가중합 완료 · 이제 편향을 한 번씩 더해요';
 txt(headline,m?mid:x+23,y+(m?25:25),m?14:20,bias?TRACE_COLOR:C.navy,830,m?'center':'left');
 txt(count.toLocaleString('en-US')+' / 1,024개 반영',m?mid:x+bw-23,y+(m?54:25),m?13:19,C.blue,790,m?'center':'right');
 const labels=activity?delta.map(signed):done===0?['0.0000','0.0000','0.0000']:L.biases.map(signed);
 for(let j=0;j<3;j++){
  const xx=x+bw*(j+.5)/3;
  txt(L.classes[j]+(done===groups?' 편향':''),xx,y+(m?87:58),m?12:14,cols[j],755);
  txt(labels[j],xx,y+(m?110:79),m?15:18,cols[j],820);
 }
 const short='점수 = (입력값 × 이 클래스의 가중치)의 합 + 편향';
 txt(short,mid,m?y+150:592,m?12.5:16,C.dull,710);
 const A=featureTrace;markTrace('fc',{terms:A.terms,rest:A.rest,bias:A.bias,logit:A.logit});
 stage.dataset.fcDense=JSON.stringify({size:v.length,count,products:3*count,active:a,delta,sums,biasApplied:bias,layout:'one-column',neurons,edges,cards:ys.map(c=>[boxX,c,boxW,boxH])});
 stage.dataset.fcDisplayed=String(neurons.length);
}
function softmax(logits){
 const h=Math.max(...logits),a=Array.from(logits,v=>Math.exp(v-h)),s=a.reduce((x,y)=>x+y,0);
 return a.map(v=>v/s);
}
function result(t=1){
 const L=chain[SCENE.FC], probabilities=softmax(L.val), m=mobile,a=featureTrace;
 const order=Array.from(probabilities,(_,i)=>i).sort((a,b)=>probabilities[b]-probabilities[a]);
 const xr=m?62:575, bw=m?258:485, y0=m?251:250, dy=m?104:90;
 const s=m?104:288, px=m?190:264, py=m?142:330;
 T('Softmax · 세 점수를 0~1로 바꾸기',m?190:650,m?24:61,m?23:39,C.navy,830,'center',m?350:1140);
 T('e^(각 점수) ÷ 모든 e^(점수)의 합',m?190:650,m?59:111,m?14:20,C.dull,675);
 panel($('photo'),px,py,s,.18,{edge:'#b8d3b4'});
 if(!m){T('입력 이미지',px,py+s*.72,22,C.dull,710);arrow(447,326,526,326,C.blue,2.3);}
 const reg=[];
 for(let j=0;j<order.length;j++){
  const i=order[j],name=L.classes[i],prob=probabilities[i],y=y0+j*dy,cc=i===a.i?TRACE_COLOR:'#3d73a9',
   ww=bw*prob*smooth(t);
  T(name,xr,y-21,m?18:24,cc,815,'left');
  T(prob.toFixed(2),xr+bw,y-21,m?19:26,cc,830,'right');
  round(xr,y,bw,m?15:20,m?5:7);g.fillStyle='#d9e6f1';g.fill();
  if(ww>.08){round(xr,y,ww,m?15:20,Math.min(m?5:7,ww*.5));g.fillStyle=cc;g.fill();}
  T('FC 점수 '+score(L.val[i]),xr,y+(m?34:42),m?12:16,i===a.i?TRACE_COLOR:C.dull,i===a.i?795:625,'left');
  reg.push({label:name,prob,width:ww,totalWidth:bw});
 }
 const base=y0+2*dy+(m?61:72);
 line(xr,base,xr+bw,base,'#8ba9c6',1.1);
 for(let i=0;i<3;i++){const x=xr+i*bw*.5;line(x,base,x,base+7,'#8ba9c6',1.1);T(['0','0.5','1'][i],x,base+21,m?12:15,C.dull,670);}
 T('e^('+score(a.logit)+') ÷ 세 지수값의 합 ≈ '+probabilities[a.i].toFixed(2),m?190:818,base+(m?48:54),m?17:23,TRACE_COLOR,820);
 T('세 값의 합 = '+probabilities.reduce((x,y)=>x+y,0).toFixed(3),m?190:818,base+(m?76:84),m?14:17,C.dull,720);
 stage.dataset.softmaxBars=JSON.stringify(reg);
 markTrace('softmax',{logit:a.logit,probability:probabilities[a.i]});
}
function reluScene(L,t){
 const m=mobile,q=L.reluExamples,ch=q[0].channel,v=L.convViews[ch],H=L.shape[0],W=L.shape[1];
 const cx=m?190:640, cy=m?186:246, s=m?126:208, left=m?79:324, right=2*cx-left;
 // The plate travels to the right while the operation writes its original columns in left-to-right order.
 const ease=x=>.45*x+.55*smooth(x),phase=(x,a,b)=>ease(minmax((x-a)/(b-a)));
 const motion=phase(t,.05,.94),crossing=phase(t,.20,.80);
 const px=RED.matches?cx:lerp(left,right,motion);
 const columns=Math.round(crossing*W),first=0,cut=px-s/2+s*columns/W,gate=cut;
 const shift=s*(m?.055:.068),top=cy-s/2; // subtle perspective; x coordinates stay aligned to the gate
 const role=L===net.layers[0]?'1':'2';
 T('ReLU '+role+' · 음수만 0으로',cx,m?29:43,m?24:37,C.navy,840);
 T('왼쪽부터 한 열씩 적용합니다. 같은 칸에서 음수만 0이 됩니다.',cx,m?62:86,m?14:21,C.dull,680);
 function outline(x){g.save();g.translate(x,cy);g.transform(1,-shift/s,0,1,0,0);g.setLineDash([4,5]);g.strokeStyle='#9ab4c8';g.lineWidth=1.4;g.strokeRect(-s/2,-s/2,s,s);g.restore();}
 if(!RED.matches){outline(left);outline(right);}
 // Display a single plate. Before crossing, its actual signed values are painted.
 // Only the completed original columns are replaced with actual post-activation cells.
 g.save();g.translate(px,cy);g.transform(1,-shift/s,0,1,0,0);
 g.fillStyle='#b7cbd9';g.fillRect(-s/2+4,-s/2+5,s,s);
 g.imageSmoothingEnabled=false;g.drawImage(L.preImages[ch],-s/2,-s/2,s,s);
 if(columns){g.drawImage(L.afterImages[ch],0,0,columns,H,-s/2,-s/2,s*columns/W,s);}
 g.strokeStyle='#526f83';g.lineWidth=m?1.5:2;g.strokeRect(-s/2,-s/2,s,s);g.restore();
 const y1=cy-s/2-shift*.7-6,y2=cy+s/2+shift*.7+6;
 if(t>.06&&t<.94){
  line(gate,y1,gate,y2,'#ffffff',m?6:10);line(gate,y1,gate,y2,'#196b77',m?2.9:4);
  for(let y of [y1,y2]){point(gate,y,m?3.5:5,'#196b77');}
 }
 for(let j=0;j<2;j++){
  const e=q[j],x=px-s/2+(e.col+.5)*s/W, y=cy-s/2+(e.row+.5)*s/H-(x-px)*shift/s;
  const col=j===0?'#883585':'#087566';g.save();g.strokeStyle='#fff';g.lineWidth=m?3.5:5.4;g.strokeRect(x-s/(2*W),y-s/(2*H),s/W,s/H);
  g.strokeStyle=col;g.lineWidth=m?1.6:2.6;g.strokeRect(x-s/(2*W),y-s/(2*H),s/W,s/H);g.restore();
 }
 const zerosByCol=L.zeroColumns||(L.zeroColumns=Array.from({length:W},(_,col)=>{let z=0;for(let r=0;r<H;r++)z+=Number(v.preData[r*W+col]<0);return z}));
 const passed=columns*H,zeroed=zerosByCol.slice(0,columns).reduce((a,b)=>a+b,0),kept=passed-zeroed;
 T(RED.matches?'이동을 줄인 보기 · 같은 자리에서 변환': '입력',m?(RED.matches?cx:left):(RED.matches?cx:left),m?100:117,m?13:17,C.dull,740);
 if(!RED.matches)T('출력',right,m?100:117,m?13:17,C.teal,780);
 T('채널 '+(ch+1)+'  ·  '+W+' × '+H+' 그대로     |     통과 '+passed.toLocaleString('en-US')+' / '+(W*H).toLocaleString('en-US')+'칸',cx,m?279:379,m?13:18,C.blue,745);
 const gy=m?405:489,gx=m?92:363,rad=m?43:54,domain=Math.max(...q.map(o=>Math.abs(o.before)))*1.22;
 T('ReLU(x) = max(0, x)',gx,gy-rad-(m?28:22),m?14:17,C.navy,790);
 arrow(gx-rad-8,gy,gx+rad+15,gy,'#7691a7',1.2);arrow(gx,gy+14,gx,gy-rad-12,'#7691a7',1.2);
 line(gx-rad,gy,gx,gy,C.navy,2.6);line(gx,gy,gx+rad,gy-rad,C.navy,2.6);T('0',gx-7,gy+10,10,C.dull,650);
 T('x',gx+rad+16,gy+13,12,C.dull,650);T('y',gx+12,gy-rad-13,12,C.dull,650);
 q.forEach((e,j)=>{let X=gx+e.before*rad/domain,Y=gy-e.after*rad/domain;point(X,Y,m?4.6:6.5,'#fff');point(X,Y,m?3.2:4.5,j?'#087566':'#883585')});
 const examplesX=m?256:847,ty=m?346:454;
 T('같은 칸의 실제 값',examplesX,ty,m?13:17,C.dull,720);
 q.forEach((e,j)=>T((j?'양수  ':'음수  ')+score(e.before)+'  →  '+score(e.after),examplesX,ty+(j+1)*(m?30:32),m?16:22,j?'#09675f':'#793278',790));
 T('음수 '+zeroed+'칸은 0으로  ·  나머지 '+kept+'칸은 그대로',cx,m?476:553,m?15:18,C.navy,790);
 signedLegend(m?113:564,m?517:572,m?154:152,L.reluScale);
 if(m)T('보라 = 음수     밝은색 = 0     청록 = 양수',cx,568,13,C.dull,710);
 stage.dataset.reluExamples=JSON.stringify(q);stage.dataset.reluOperator=JSON.stringify({rule:'max(0,x)',points:q});
 stage.dataset.reluSweep=JSON.stringify({direction:'left-to-right',first,channel:ch,width:W,height:H,columns,passed,total:W*H,zeroed,kept,gateX:gate,plateX:px,cutX:cut,side:s,cy,shift});
}
function photoBounds(){
 const s=Math.min(w*.85,h*.76,520);
 return {s,x:(w-s)/2,y:(h-s)/2};
}
function imageOnly(){
 g.setTransform(pixelRatio,0,0,pixelRatio,0,0);
 g.fillStyle='#fff';g.fillRect(0,0,w,h);
 const r=photoBounds(),p=$('photo');
 g.imageSmoothingEnabled=true;g.drawImage(p,r.x,r.y,r.s,r.s);
 stage.dataset.hero='photo-only';
}
function appleCues(t){
 const r=photoBounds(),s=r.s,cx=r.x+s/2,wide=!mobile;
 g.setTransform(pixelRatio,0,0,pixelRatio,0,0);g.fillStyle='#fff';g.fillRect(0,0,w,h);
 g.imageSmoothingEnabled=true;g.drawImage($('photo'),r.x,r.y,s,s);
 const sz=wide?22:14,blue='#174e87',muted='#4c657d',green='#146c61';
 T('어떤 단서로 사과라고 알아볼까요?',cx,wide?35:49,wide?35:23,C.navy,820,'center',w-36);
 const anchor=(u,v)=>[r.x+u*s,r.y+v*s], left=r.x, right=r.x+s, bottom=r.y+s, below=h-bottom;
 const cue=[
  {name:'둥근 윤곽',spot:anchor(.132,.53),at:wide?[left-92,r.y+s*.62]:[cx-s*.27,bottom+Math.min(61,below*.36)],col:blue,delay:.08,edge:-1},
  {name:'초록빛',spot:anchor(.689,.54),at:wide?[right+103,r.y+s*.57]:[cx+s*.26,bottom+Math.min(61,below*.36)],col:green,delay:.35,edge:1},
  {name:'꼭지',spot:anchor(.515,.107),at:wide?[right+95,r.y+s*.095]:[cx+s*.26,r.y-23],col:blue,delay:.63},
 ];
 let shown=0;
 for(const o of cue){
  const f=smooth(minmax((t-o.delay)/.24));if(f<=0)continue;
  const [ax,ay]=o.spot,[bx,by]=o.at,dir=bx>=ax?1:-1;
  const k0=wide?bx-dir*42:bx, k1=wide?by:by+(by>ay?-13:13);
  g.save();g.globalAlpha=f;
  g.beginPath();g.moveTo(ax,ay);
  if(wide)g.quadraticCurveTo(lerp(ax,k0,.56),ay,k0,k1);
  else if(by>ay){
   const xEdge=o.edge<0?left+10:right-10;
   g.lineTo(xEdge,lerp(ay,bottom,.72));g.lineTo(xEdge,bottom+15);g.lineTo(k0,k1);
  }else{g.quadraticCurveTo(lerp(ax,k0,.38),k1,k0,k1);}
  g.strokeStyle='#ffffff';g.lineWidth=4.2;g.stroke();g.strokeStyle=o.col;g.lineWidth=1.45;g.stroke();
  point(ax,ay,wide?6:4.5,'#fff');point(ax,ay,wide?3.7:2.8,o.col);
  round(bx-(wide?52:43),by-(wide?18:13),wide?104:86,wide?36:26,7);
  g.fillStyle='#edf5fc';g.fill();g.strokeStyle='#bdcfe5';g.lineWidth=1;g.stroke();
  T(o.name,bx,by,sz,o.col,790);
  g.restore();shown++;
 }
 stage.dataset.appleCues=String(shown);
 if(wide)T('색만으로는 부족합니다. 배도 초록빛일 수 있으니까요.',cx,h-63,17,muted,650);
 else if(below>120)T('배도 초록빛일 수 있어요.',cx,bottom+Math.min(105,below*.62),13,muted,650);
}
/* v15: one controlled intervention. Both inputs follow the SAME trained:false JSON,
   same C×H×W order/zero padding as the earlier stages; no model weights are cloned/retuned. */
let comparisonCache=null;
function inferApple(input){
 function conv(src,N,L){
  const area=N*N, kernels=L.convViews.map(v=>bin(v.weights,Float32Array)),cin=L.op.cin,pre=new Float32Array(kernels.length*area);
  kernels.forEach((ker,o)=>{for(let r=0;r<N;r++)for(let c=0;c<N;c++){
   let sum=0;
   for(let ch=0;ch<cin;ch++)for(let dy=0;dy<3;dy++)for(let dx=0;dx<3;dx++){
    const y=r+dy-1,x=c+dx-1;
    if(y>=0&&y<N&&x>=0&&x<N)sum+=src[ch*area+y*N+x]*ker[ch*9+dy*3+dx];
   }
   pre[o*area+r*N+c]=sum+L.biases[o];
  }});
  return pre;
 }
 function reluPool(pre,N){
  const H=N/2,M=H*H,area=N*N,n=pre.length/area,out=new Float32Array(n*M);
  for(let ch=0;ch<n;ch++)for(let y=0;y<H;y++)for(let x=0;x<H;x++){
   const i=ch*area+(2*y)*N+2*x;out[ch*M+y*H+x]=Math.max(0,pre[i],pre[i+1],pre[i+N],pre[i+N+1]);
  }return out;
 }
 const first=conv(input,32,net.layers[0]), p1=reluPool(first,32), second=conv(p1,16,net.layers[2]),flat=reluPool(second,16),L=net.layers[5];
 const logits=L.rowWeights.map((ws,c)=>{let s=0;for(let i=0;i<ws.length;i++)s+=ws[i]*flat[i];return s+L.biases[c]});
 const ex=logits.map(x=>Math.exp(x-Math.max(...logits))),z=ex.reduce((a,b)=>a+b,0);
 return {first,flat,logits,prob:ex.map(x=>x/z)};
}
function comparisonData(){
 if(comparisonCache)return comparisonCache;
 const orig=bin(net.inputData,Float32Array),mod=orig.slice(),n=32,area=n*n,x0=13,y0=13,size=6;
 for(let ch=0;ch<3;ch++)for(let y=y0;y<y0+size;y++)for(let x=x0;x<x0+size;x++)mod[ch*area+y*n+x]*=.4;
 const a=inferApple(orig),b=inferApple(mod),diff=Float32Array.from(b.first,(v,i)=>v-a.first[i]),peaks=[],changedCount=[];
 for(let ch=0;ch<4;ch++){let max=0,peak=0,count=0;for(let i=0;i<area;i++){const v=Math.abs(diff[ch*area+i]);if(v>max){max=v;peak=i};if(v>1e-8)count++}peaks.push(peak);changedCount.push(count)}
 let changedInputs=0,outsideChanges=0,maxBaselineConvError=0;
 for(let i=0;i<area;i++)if([0,1,2].some(ch=>orig[ch*area+i]!==mod[ch*area+i])){changedInputs++;if(i%n<x0||i%n>=x0+size||Math.floor(i/n)<y0||Math.floor(i/n)>=y0+size)outsideChanges++}
 for(let ch=0;ch<4;ch++)for(let i=0;i<area;i++)maxBaselineConvError=Math.max(maxBaselineConvError,Math.abs(a.first[ch*area+i]-net.layers[0].convViews[ch].preData[i]));
 return comparisonCache={orig,mod,a,b,diff,peaks,peak:Math.max(...diff.map(Math.abs)),changedCount,changedInputs,outsideChanges,maxBaselineConvError,x0,y0,size};
}
function comparisonEvidence(){
 const d=comparisonData();return {baseScores:d.a.logits,newScores:d.b.logits,before:d.a.prob,after:d.b.prob,changedInputs:d.changedInputs,outsideChanges:d.outsideChanges,maxBaselineConvError:d.maxBaselineConvError,changedCount:d.changedCount,peaks:d.peaks,peak:d.peak,roi:[d.x0,d.y0,d.size,d.size]};
}
function showComparison(){
 const host=$('comparison');if(host.dataset.ready)return;
 const d=comparisonData(),scale=d.peak,pct=n=>(100*n).toFixed(2)+'%',signed=(v,n=3)=>(v>=0?'+':'−')+Math.abs(v).toFixed(n),N=32;
 function paintRgb(id,array){const c=$(id),cx=c.getContext('2d'),im=cx.createImageData(N,N);
  for(let j=0;j<N*N;j++){for(let k=0;k<3;k++)im.data[j*4+k]=Math.round(array[k*N*N+j]*255);im.data[j*4+3]=255}cx.putImageData(im,0,0);}
 paintRgb('cmpOrig',d.orig);paintRgb('cmpMod',d.mod);
 const maps=$('cmpMaps');
 for(let ch=0;ch<4;ch++){
  const i=d.peaks[ch],v=d.diff[ch*1024+i],f=document.createElement('figure'),c=document.createElement('canvas'),cap=document.createElement('figcaption');c.width=c.height=N;c.setAttribute('aria-hidden','true');
  const cx=c.getContext('2d'),im=cx.createImageData(N,N);for(let j=0;j<N*N;j++){const val=d.diff[ch*1024+j],u=Math.min(1,Math.abs(val)/scale),p=val>=0?[11,114,114]:[125,45,137],zero=[245,248,249];for(let k=0;k<3;k++)im.data[4*j+k]=Math.round(zero[k]+(p[k]-zero[k])*u);im.data[4*j+3]=255}cx.putImageData(im,0,0);
  const tile=document.createElement('div');tile.className='mapTile';tile.append(c);
  const border=document.createElement('i');border.setAttribute('aria-hidden','true');tile.append(border);
  cap.textContent='맵 '+(ch+1);const text=document.createElement('b');text.textContent=signed(v);text.title='절댓값이 가장 큰 변화 · 행 '+(Math.floor(i/32)+1)+' / 열 '+(i%32+1);
  f.append(tile,cap,text);maps.append(f);
 }
 $('cmpLegend').textContent='보라 감소 · 흰색 변화 없음 · 청록 증가';
 $('cmpScale').textContent='공통 눈금 ±'+scale.toFixed(3)+' · 숫자는 맵별 최대 변화(절댓값 기준)';
 const first=d.peaks[0],j=first;const loc='행 '+(Math.floor(j/32)+1)+'·열 '+(j%32+1);
 $('cmpReadout').textContent='예: 맵 1, '+loc+'의 반응 '+signed(d.a.first[first])+' → '+signed(d.b.first[first])+'.';
 const list=$('cmpScores');net.layers[5].classes.forEach((name,k)=>{
  const row=document.createElement('div');row.className='scoreRow';const title=document.createElement('strong');title.textContent=name;
  const vals=document.createElement('div');vals.className='vals';const before=document.createElement('span');before.textContent=pct(d.a.prob[k]);const after=document.createElement('b');after.textContent=pct(d.b.prob[k]);
  vals.append(before,' → ',after);const bar=document.createElement('div');bar.className='cmpTrack';bar.setAttribute('aria-hidden','true');for(const [idx,v] of [d.a.prob[k],d.b.prob[k]].entries()){const fill=document.createElement('i');fill.style.width=(v*100)+'%';fill.className=idx?'changed':'';bar.append(fill)}
  const delta=document.createElement('small');delta.textContent='변화 '+signed(100*(d.b.prob[k]-d.a.prob[k]),2)+'%p';
  row.append(title,vals,bar,delta);list.append(row);
 });
 const aTop=d.a.prob.indexOf(Math.max(...d.a.prob)),bTop=d.b.prob.indexOf(Math.max(...d.b.prob));
 $('cmpTake').textContent=aTop===bTop?'국소 반응과 세 점수는 달라졌지만, 1위는 여전히 '+net.layers[5].classes[bTop]+'예요.':'가장 높은 클래스가 '+net.layers[5].classes[aTop]+'에서 '+net.layers[5].classes[bTop]+'로 바뀌었어요.';
 host.dataset.ready='1';
}

let lastOperatorFrame=0;
function draw(flow=1){
 if(step===SCENE.Compare)return;
 if(chain[step].pool||chain[step].flat||chain[step].kind==="relu"||step===SCENE.FC)lastOperatorFrame=flow;
 if(step<SCENE.Flat)delete stage.dataset.trace;
 if(step===SCENE.Photo){imageOnly();return}
 delete stage.dataset.hero;
 if(step===SCENE.Cues){appleCues(flow);return}
 world();
 if(step===SCENE.RGB)inputScene(flow);
 else if(step===SCENE.Conv2)conv2Rack(flow,cells);
 else if(step===SCENE.Conv1)convScene(flow,cells);
 else if(chain[step].kind==='relu')reluScene(chain[step].layer,flow);
 else if(chain[step].pool)poolScene(step,flow);
 else if(chain[step].flat)flatScene(step,flow);
 else if(step===SCENE.FC)fcScene(flow);
 else if(step===SCENE.Result)result(flow);
 g.restore();
}
function layout(){
 // Slidev scales a landscape presentation inside the viewport, also on a portrait device.
 const r=stage.getBoundingClientRect();if(r.width<2||r.height<2)return;
 w=1280;h=w*r.height/r.width;mobile=false;
 const bw=mobile?380:1280,bh=mobile?680:608, extra=mobile?40:29;k=Math.min(w/bw,h/(bh+extra));
 ox=(w-bw*k)/2;oy=(h-(bh+extra)*k)/2;pixelRatio=Math.min(devicePixelRatio||1,2);
 if(stage.width!==Math.round(w*pixelRatio)||stage.height!==Math.round(h*pixelRatio)){stage.width=Math.round(w*pixelRatio);stage.height=Math.round(h*pixelRatio);}
 draw(chain[step].pool||chain[step].flat||chain[step].kind==="relu"||step===SCENE.FC?lastOperatorFrame:1);
}
function update(){
 const L=chain[step], conv=L.kind==='conv';
 host.dataset.step=String(step);
 const isComparison=step===SCENE.Compare;stage.hidden=isComparison;$('comparison').hidden=!isComparison;if(isComparison){showComparison();$('comparison').scrollTop=0;}
 $('title').textContent=step===SCENE.Photo?'사과 사진 한 장':step===SCENE.Cues?'사람이 사과를 알아보는 단서':step===SCENE.RGB?'빨강·초록·파랑 세 채널':step===SCENE.Conv2?'두 번째 합성곱 · 특징 맵 4장에서 16장으로':conv?L.tag+' · 같은 위치, 다른 필터':L.kind==='relu'?L.tag+' · 음수는 0, 양수는 그대로':step===SCENE.Result?'Softmax · 초록 사과, 빨간 사과, 배':L.name;
 let msg=step===SCENE.Photo||step===SCENE.Compare?'':step===SCENE.Cues?'사람은 전체 모습과 단서를 함께 봅니다. CNN 필터는 작은 창으로 이미지 전체를 훑으며 픽셀 패턴을 뽑고 조합합니다. 표시한 단서는 사람이 보는 예시입니다.':step===SCENE.RGB?'학습하지 않은 설명용 CNN입니다. 사진을 32×32로 줄이고 빨강·초록·파랑 값을 분리합니다. 사진: Amanda Mills / CDC PHIL 13652.':
 step===SCENE.Conv2?'합성곱(Conv)은 작은 창에서 패턴을 찾습니다. 네 채널을 함께 읽는 필터 16개가 특징 맵 16장을 만듭니다.':
 step===SCENE.Conv1?'합성곱(Conv)은 작은 창에서 패턴을 찾습니다. 3×3 창의 세 색 채널과 필터를 곱해 더하고 편향을 더해, 출력 한 칸을 만듭니다.':
 L.kind==='relu'?'ReLU는 음수를 0으로 바꾸고, 양수와 0은 그대로 통과시킵니다. 모든 채널이 같은 규칙을 따릅니다.':
 step===SCENE.Result?'설명용으로 정한 가중치의 결과입니다(FC 공통 배율 1.63). 실제 분류기의 정확도나 확신도를 뜻하지 않습니다.':
 L.readout?'예: '+featureTrace.position+'번째 입력 '+precise(featureTrace.value)+' × 초록 사과 가중치 '+precise(featureTrace.terms[0].weight)+' = '+precise(featureTrace.terms[0].term)+' · 설명용 고정 가중치이며 표시값은 반올림했습니다.':R_note(L);
 $('caption').textContent=msg;
 const a=featureTrace,q=a.terms[0],ratio=net.top.find(x=>x.id===a.i).prob.toFixed(2);
 const accessibleTrace=step===SCENE.Flat?a.position+'번째 값 '+precise(a.value)+'는 그대로입니다.':
  step===SCENE.FC?'한 줄의 입력 벡터 중 16개를 대표로 표시했습니다. 각 점에서 선이 세 클래스 각각으로 이어집니다. 실제로는 1,024개 입력값 모두가 세 클래스에 각각 연결됩니다. 64개씩 가중치를 곱해 누적하고 각 클래스의 편향을 한 번 더합니다. 초록 사과, 빨간 사과, 배의 점수는 각각 '+Array.from(chain[SCENE.FC].val,x=>precise(x,4)).join(', ')+'. 확률은 다음 단계에서 계산합니다.':
  step===SCENE.Result?'Flatten '+a.position+'번째 값도 더해 얻은 초록 사과 점수 '+score(a.logit)+'. 초록 사과의 지수값을 세 지수값의 합으로 나누면 '+ratio+'.':'';
 stage.setAttribute('aria-label',step===SCENE.Photo?'사과 사진 한 장':[$('title').textContent,msg,step===SCENE.Result?net.top.map(o=>o.name+': '+o.prob.toFixed(3)).join(', '):shape(L.shape),accessibleTrace].filter(Boolean).join('. '));
}
function R_note(L){
 if(L.flat)return '크기순으로 정렬하지 않습니다. 채널 1~4에서 왼쪽부터 한 행씩 256개를 펼칩니다. FC에는 실제 1,024개가 값과 순서 그대로 전달됩니다.';
 if(L.pool)return '최대 풀링(Max Pooling)은 2×2 영역마다 가장 큰 값 하나만 남겨 특징 맵을 줄입니다. 채널 수는 그대로입니다.';
 return '이전 층의 실제 값을 다음 층으로 전달합니다.';
}
function progress(t){
 const intro=step===SCENE.Conv1?.22:.17;
 if(t<intro)return Math.min(6,Math.floor(t/intro*6));
 return Math.min(total,6+Math.floor(Math.pow(minmax((t-intro)/(.965-intro)),1.13)*(total-6)));
}
function counts(n){cells=n;if(n===0)stage.dataset.filled=JSON.stringify(Array(step===SCENE.Conv2?16:4).fill(0));}
function run(now){
 const L=chain[step],isConv=L.kind==='conv',
  duration=isConv?(step===SCENE.Conv1?(RED.matches?7150:9700):(step===SCENE.Conv2?(RED.matches?3900:6500):(RED.matches?2900:4450))):
  L.kind==='cues'?(RED.matches?1500:2750):L.kind==='relu'?(RED.matches?2900:5350):L.pool?(step===SCENE.Pool1?7400:4800):L.flat?(RED.matches?1850:8500):step===SCENE.FC?(RED.matches?50:11400):(RED.matches?400:860);
 const t=minmax((now-began)/duration);elapsed=now-began;
 if(isConv||L.pool||step===SCENE.FC){if(isConv)counts(progress(t));if(t===1){stage.dataset.state='done';}}
 draw(t);if(t<1)tick=requestAnimationFrame(run);else stage.dataset.demoDone='1';
}
function move(n){
 if(n===step||n<0||n>=chain.length)return;
 cancelAnimationFrame(tick);old=step;step=n;elapsed=0;counts(0);delete stage.dataset.demoDone;delete stage.dataset.poolDisplayed;delete stage.dataset.flatDisplayed;delete stage.dataset.convWindow;delete stage.dataset.poolFlow;delete stage.dataset.flatFlow;delete stage.dataset.rackMaps;delete stage.dataset.carryMaps;delete stage.dataset.rackChannels;delete stage.dataset.reluExamples;delete stage.dataset.reluOperator;delete stage.dataset.fcDisplayed;delete stage.dataset.fcNetwork;delete stage.dataset.fcDense;delete stage.dataset.reluSweep;delete stage.dataset.appleCues;delete stage.dataset.softmaxBars;
 const L=chain[step],conv=L.kind==='conv';total=conv?L.shape[0]*L.shape[1]:0;stage.dataset.total=String(total);stage.dataset.state=conv||L.pool||step===SCENE.FC?'running':'idle';
 update();
 if(step===SCENE.Compare)return;
 layout();began=performance.now();
 if(RED.matches){if(conv)counts(total);draw(1);stage.dataset.demoDone='1';stage.dataset.state='done';return}
 draw(0);tick=requestAnimationFrame(run)
}
async function boot(){
 await Promise.all([$('photo').decode(),$('apple').decode(),document.fonts.load('700 22px "Lecture Pretendard"')]);
 if(disposed)return;
 const N=net.input[0],tmp=makeCanvas(N,N),p=tmp.getContext('2d',{willReadFrequently:true});p.drawImage($('apple'),0,0);
 const pix=p.getImageData(0,0,N,N);
 for(let ch=0;ch<3;ch++){
  const c=makeCanvas(N,N),d=c.getContext('2d'),q=d.createImageData(N,N);
  for(let j=0;j<pix.data.length;j+=4){q.data[j+ch]=pix.data[j+ch];q.data[j+3]=255}
  d.putImageData(q,0,0);rgbCanvases.push(c);
 }
 ready=true;update();layout();move(requested);observer.observe(stage);host.dataset.ready='1';
}
let ready=false, disposed=false, requested=0;
const observer=new ResizeObserver(()=>{if(!disposed && step!==SCENE.Compare)layout()});
boot().catch(e=>{if(!disposed){host.dataset.error='true';$('caption').textContent='그림을 불러오지 못했습니다. 강의 페이지를 새로고침해 주세요.';console.error(e)}});
return { show(n){requested=n;if(ready&&!disposed)move(n)}, dispose(){disposed=true;cancelAnimationFrame(tick);observer.disconnect()} };
}
