export {};
type Kind='table'|'chair'|'hearth'|'cabinet'|'plant'|'ray';
type Asset={id:number;kind:Kind;x:number;y:number;w:number;d:number;h:number;rotation:number};
const canvas=document.querySelector<HTMLCanvasElement>('#stage')!,ctx=canvas.getContext('2d')!;
const select=document.querySelector<HTMLSelectElement>('#asset')!,stats=document.querySelector<HTMLDivElement>('#stats')!;
const origin={x:550,y:90},unit=32,half=16;let serial=0,selected=0,showCollision=true,drag:Asset|null=null;
const specs:Record<Kind,{w:number;d:number;h:number;color:string;label:string}>={table:{w:2,d:2,h:2,color:'#98734b',label:'Dining table'},chair:{w:1,d:1,h:2,color:'#b58a57',label:'Chair'},hearth:{w:2,d:1,h:3,color:'#65716a',label:'Hearth'},cabinet:{w:1,d:2,h:3,color:'#78563d',label:'Cabinet'},plant:{w:1,d:1,h:2,color:'#587b51',label:'Plant'},ray:{w:1,d:1,h:2,color:'#c4b5a0',label:'Ray reference'}};
let assets:Asset[]=[{id:++serial,kind:'table',x:7,y:5,w:2,d:2,h:2,rotation:0},{id:++serial,kind:'chair',x:6,y:6,w:1,d:1,h:2,rotation:0},{id:++serial,kind:'chair',x:9,y:6,w:1,d:1,h:2,rotation:0},{id:++serial,kind:'hearth',x:3,y:2,w:2,d:1,h:3,rotation:0},{id:++serial,kind:'cabinet',x:11,y:2,w:1,d:2,h:3,rotation:0},{id:++serial,kind:'plant',x:3,y:8,w:1,d:1,h:2,rotation:0},{id:++serial,kind:'ray',x:7,y:8,w:1,d:1,h:2,rotation:0}];
function p(x:number,y:number,z=0){return{x:origin.x+(x-y)*unit,y:origin.y+(x+y)*half-z*unit}}
function poly(points:{x:number;y:number}[],fill:string,stroke='#26342e'){ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.stroke()}
function footprint(a:Asset){return [p(a.x,a.y),p(a.x+a.w,a.y+a.d),p(a.x+a.w,a.y+a.d),p(a.x+a.w,a.y+a.d)];}
function corners(a:Asset){return [p(a.x,a.y),p(a.x+a.w,a.y),p(a.x+a.w,a.y+a.d),p(a.x,a.y+a.d)]}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#192723';ctx.fillRect(0,0,canvas.width,canvas.height);
 for(let x=0;x<=14;x++)for(let y=0;y<=10;y++){const q=[p(x,y),p(x+1,y),p(x+1,y+1),p(x,y+1)];poly(q,'rgba(91,125,101,.035)','#30453a')}
 const floor=[p(1,1),p(13,1),p(13,9),p(1,9)];poly(floor,'rgba(119,135,107,.07)','#789078');
 const ordered=[...assets].sort((a,b)=>(a.x+a.y+a.d)-(b.x+b.y+b.d));
 for(const a of ordered){const c=corners(a),top=c.map(q=>({x:q.x,y:q.y-a.h*unit}));const s=specs[a.kind];
 poly([c[1],c[2],top[2],top[1]],shade(s.color,-24));poly([c[2],c[3],top[3],top[2]],shade(s.color,-40));poly(top,s.color,a.id===selected?'#fff0a8':'#26342e');
 if(showCollision){poly(c,'rgba(232,144,66,.13)','#e99a50')}
 const center=p(a.x+a.w/2,a.y+a.d/2,a.h);ctx.fillStyle='#f1e9d4';ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(s.label,center.x,center.y-4);
 if(a.id===selected){ctx.strokeStyle='#f7d778';ctx.lineWidth=2;ctx.strokeRect(center.x-3,center.y-3,6,6);ctx.lineWidth=1}
 }
 ctx.fillStyle='#c5d1c0';ctx.font='13px ui-monospace';ctx.textAlign='left';ctx.fillText('ROOM BLOCKOUT  ·  12 × 8 GRID CELLS  ·  32 WORLD UNITS / CELL',20,28);
 const a=assets.find(v=>v.id===selected);stats.innerHTML=a?'<b>Selected: '+specs[a.kind].label+'</b><br>Grid position: ('+a.x+', '+a.y+')<br>Footprint: '+a.w+' × '+a.d+' cells<br>Height: '+a.h+' cells<br>Rotation: '+a.rotation+'°<br>Pivot: bottom-centre / ground plane<br>Collision: footprint polygon':'No object selected';}
function shade(hex:string,delta:number){const n=parseInt(hex.slice(1),16),r=Math.max(0,Math.min(255,(n>>16)+delta)),g=Math.max(0,Math.min(255,((n>>8)&255)+delta)),b=Math.max(0,Math.min(255,(n&255)+delta));return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('')}
function toGrid(px:number,py:number){const sx=(px-origin.x)/unit,sy=(py-origin.y)/half;return{x:Math.round((sx+sy)/2),y:Math.round((sy-sx)/2)}}
function hit(a:Asset,x:number,y:number){const c=corners(a);let inside=false;for(let i=0,j=c.length-1;i<c.length;j=i++){if(((c[i].y>y)!==(c[j].y>y))&&(x<(c[j].x-c[i].x)*(y-c[i].y)/(c[j].y-c[i].y)+c[i].x))inside=!inside}return inside}
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width,y=(e.clientY-r.top)*canvas.height/r.height;const a=[...assets].reverse().find(v=>hit(v,x,y));if(a){selected=a.id;drag=a;canvas.setPointerCapture(e.pointerId)}else selected=0;draw()});
canvas.addEventListener('pointermove',e=>{if(!drag)return;const r=canvas.getBoundingClientRect(),g=toGrid((e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height);drag.x=Math.max(1,Math.min(12-drag.w,g.x));drag.y=Math.max(1,Math.min(8-drag.d,g.y));draw()});
canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
document.querySelector('#add')!.addEventListener('click',()=>{const kind=select.value as Kind,s=specs[kind],a={id:++serial,kind,x:6,y:4,w:s.w,d:s.d,h:s.h,rotation:0};assets.push(a);selected=a.id;draw()});
function rotate(){const a=assets.find(v=>v.id===selected);if(!a)return;[a.w,a.d]=[a.d,a.w];a.rotation=(a.rotation+90)%360;draw()}
document.querySelector('#rotate')!.addEventListener('click',rotate);document.querySelector('#collision')!.addEventListener('click',()=>{showCollision=!showCollision;draw()});
document.querySelector('#reset')!.addEventListener('click',()=>{assets=[];selected=0;serial=0;draw()});
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='r')rotate();if(e.key.toLowerCase()==='c'){showCollision=!showCollision;draw()}if(e.key==='Delete'){assets=assets.filter(a=>a.id!==selected);selected=0;draw()}});
draw();