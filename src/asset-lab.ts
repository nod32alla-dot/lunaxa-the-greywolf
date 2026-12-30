import {ASSET_SPECS,validateAssets,serializeAssetManifest,type AssetDefinition,type AssetKind} from './assets/asset-schema';
type Asset=AssetDefinition&{numericId:number};
const canvas=document.querySelector<HTMLCanvasElement>('#stage')!,ctx=canvas.getContext('2d')!;
const select=document.querySelector<HTMLSelectElement>('#asset')!,stats=document.querySelector<HTMLDivElement>('#stats')!,report=document.querySelector<HTMLDivElement>('#validation')!;
const origin={x:550,y:90},unit=32,half=16;let serial=0,selected=0,showCollision=true,drag:Asset|null=null;
const colors:Record<AssetKind,string>={table:'#98734b',chair:'#b58a57',hearth:'#65716a',cabinet:'#78563d',plant:'#587b51',ray:'#c4b5a0'};
const labels:Record<AssetKind,string>={table:'Dining table',chair:'Chair',hearth:'Hearth',cabinet:'Cabinet',plant:'Plant',ray:'Ray reference'};
function make(kind:AssetKind,x:number,y:number):Asset{const s=ASSET_SPECS[kind];return{numericId:++serial,id:kind+'-'+serial,kind,position:{x,y},footprint:{width:s.width,depth:s.depth},height:s.height,pivot:'footprint-origin',rotation:0,solid:s.solid,interactionAnchors:[]}}
let assets:Asset[]=[make('table',7,5),make('chair',5,6),make('chair',10,6),make('hearth',2,2),make('cabinet',11,2),make('plant',2,7),make('ray',7,7)];
function p(x:number,y:number,z=0){return{x:origin.x+(x-y)*unit,y:origin.y+(x+y)*half-z*unit}}
function poly(points:{x:number;y:number}[],fill:string,stroke='#26342e'){ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=stroke;ctx.stroke()}
function corners(a:Asset){const{x,y}=a.position,{width:w,depth:d}=a.footprint;return[p(x,y),p(x+w,y),p(x+w,y+d),p(x,y+d)]}
function shade(hex:string,delta:number){const n=parseInt(hex.slice(1),16),r=Math.max(0,Math.min(255,(n>>16)+delta)),g=Math.max(0,Math.min(255,((n>>8)&255)+delta)),b=Math.max(0,Math.min(255,(n&255)+delta));return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('')}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#192723';ctx.fillRect(0,0,canvas.width,canvas.height);
 for(let x=0;x<=14;x++)for(let y=0;y<=10;y++)poly([p(x,y),p(x+1,y),p(x+1,y+1),p(x,y+1)],'rgba(91,125,101,.035)','#30453a');
 poly([p(1,1),p(13,1),p(13,9),p(1,9)],'rgba(119,135,107,.07)','#789078');
 const issues=validateAssets(assets);
 const bad=new Set(issues.flatMap(i=>i.assetIds));
 for(const a of [...assets].sort((a,b)=>(a.position.x+a.position.y+a.footprint.depth)-(b.position.x+b.position.y+b.footprint.depth))){
  const c=corners(a),top=c.map(q=>({x:q.x,y:q.y-a.height*unit})),s=colors[a.kind];
  poly([c[1],c[2],top[2],top[1]],shade(s,-24));poly([c[2],c[3],top[3],top[2]],shade(s,-40));
  poly(top,s,a.numericId===selected?'#fff0a8':bad.has(a.id)?'#ff5e55':'#26342e');
  if(showCollision)poly(c,a.solid?'rgba(232,144,66,.13)':'rgba(90,170,220,.08)',bad.has(a.id)?'#ff5e55':a.solid?'#e99a50':'#63b8df');
  const center=p(a.position.x+a.footprint.width/2,a.position.y+a.footprint.depth/2,a.height);
  ctx.fillStyle='#f1e9d4';ctx.font='12px system-ui';ctx.textAlign='center';ctx.fillText(labels[a.kind],center.x,center.y-4);
  if(a.numericId===selected){ctx.strokeStyle='#f7d778';ctx.lineWidth=2;ctx.strokeRect(center.x-3,center.y-3,6,6);ctx.lineWidth=1}
 }
 ctx.fillStyle='#c5d1c0';ctx.font='13px ui-monospace';ctx.textAlign='left';ctx.fillText('ROOM BLOCKOUT · 12 × 8 CELLS · 32 WORLD UNITS / CELL',20,28);
 const a=assets.find(v=>v.numericId===selected);
 stats.innerHTML=a?'<b>Selected: '+labels[a.kind]+'</b><br>Id: '+a.id+'<br>Grid position: ('+a.position.x+', '+a.position.y+')<br>Footprint: '+a.footprint.width+' × '+a.footprint.depth+' cells<br>Height: '+a.height+' cells<br>Rotation: '+a.rotation+'°<br>Pivot: '+a.pivot+'<br>Collision: '+(a.solid?'solid':'non-solid'):'No object selected';
 report.innerHTML=issues.length?'<b>'+issues.length+' validation issue(s)</b><br>'+issues.map(i=>'• '+i.severity.toUpperCase()+': '+i.message).join('<br>'):'<b style="color:#9bd5a2">✓ No footprint or room-boundary errors</b>';
}
function toGrid(px:number,py:number){const sx=(px-origin.x)/unit,sy=(py-origin.y)/half;return{x:Math.round((sx+sy)/2),y:Math.round((sy-sx)/2)}}
function hit(a:Asset,x:number,y:number){const c=corners(a);let inside=false;for(let i=0,j=c.length-1;i<c.length;j=i++){if(((c[i].y>y)!==(c[j].y>y))&&(x<(c[j].x-c[i].x)*(y-c[i].y)/(c[j].y-c[i].y)+c[i].x))inside=!inside}return inside}
canvas.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*canvas.width/r.width,y=(e.clientY-r.top)*canvas.height/r.height;const a=[...assets].reverse().find(v=>hit(v,x,y));if(a){selected=a.numericId;drag=a;canvas.setPointerCapture(e.pointerId)}else selected=0;draw()});
canvas.addEventListener('pointermove',e=>{if(!drag)return;const r=canvas.getBoundingClientRect(),g=toGrid((e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height);drag.position.x=Math.max(1,Math.min(12-drag.footprint.width+1,g.x));drag.position.y=Math.max(1,Math.min(8-drag.footprint.depth+1,g.y));draw()});
canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
document.querySelector('#add')!.addEventListener('click',()=>{const a=make(select.value as AssetKind,6,4);assets.push(a);selected=a.numericId;draw()});
function rotate(){const a=assets.find(v=>v.numericId===selected);if(!a)return;[a.footprint.width,a.footprint.depth]=[a.footprint.depth,a.footprint.width];a.rotation=((a.rotation+90)%360) as 0|90|180|270;draw()}
document.querySelector('#rotate')!.addEventListener('click',rotate);
document.querySelector('#collision')!.addEventListener('click',()=>{showCollision=!showCollision;draw()});
document.querySelector('#reset')!.addEventListener('click',()=>{assets=[];selected=0;draw()});
document.querySelector('#export')!.addEventListener('click',()=>{const clean=assets.map(({numericId,...a})=>a);const blob=new Blob([serializeAssetManifest(clean)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='lunaxa-asset-manifest.json';link.click();URL.revokeObjectURL(url)});
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='r')rotate();if(e.key.toLowerCase()==='c'){showCollision=!showCollision;draw()}if(e.key==='Delete'){assets=assets.filter(a=>a.numericId!==selected);selected=0;draw()}});
draw();
