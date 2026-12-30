export type AssetKind='table'|'chair'|'hearth'|'cabinet'|'plant'|'ray';
export interface GridPoint { x:number; y:number }
export interface AssetDefinition {
 id:string; kind:AssetKind; position:GridPoint; footprint:{width:number;depth:number}; height:number;
 pivot:'footprint-origin'; rotation:0|90|180|270; solid:boolean; interactionAnchors:GridPoint[];
}
export interface AssetSpec { width:number; depth:number; height:number; solid:boolean }
export const ROOM={width:12,depth:8,margin:1} as const;
export const ASSET_SPECS:Record<AssetKind,AssetSpec>={
 table:{width:2,depth:2,height:2,solid:true},chair:{width:1,depth:1,height:2,solid:true},
 hearth:{width:2,depth:1,height:3,solid:true},cabinet:{width:1,depth:2,height:3,solid:true},
 plant:{width:1,depth:1,height:2,solid:false},ray:{width:1,depth:1,height:2,solid:true}
};
export interface ValidationIssue {code:'OUT_OF_BOUNDS'|'OVERLAP'|'BLOCKED_LANE'|'INVALID_DIMENSIONS';severity:'error'|'warning';assetIds:string[];message:string}
export function boundsOf(a:AssetDefinition){return{x:a.position.x,y:a.position.y,width:a.footprint.width,height:a.footprint.depth}}
export function overlaps(a:AssetDefinition,b:AssetDefinition):boolean{
 const A=boundsOf(a),B=boundsOf(b);
 return A.x<B.x+B.width&&A.x+A.width>B.x&&A.y<B.y+B.height&&A.y+A.height>B.y;
}
export function validateAssets(assets:AssetDefinition[]):ValidationIssue[]{
 const issues:ValidationIssue[]=[];
 for(const a of assets){
  if(!Number.isInteger(a.position.x)||!Number.isInteger(a.position.y)||!Number.isInteger(a.footprint.width)||!Number.isInteger(a.footprint.depth)||a.footprint.width<1||a.footprint.depth<1||!Number.isFinite(a.height)||a.height<=0){
   issues.push({code:'INVALID_DIMENSIONS',severity:'error',assetIds:[a.id],message:a.id+' has invalid grid dimensions or height.'});continue;
  }
  const b=boundsOf(a);
  if(b.x<ROOM.margin||b.y<ROOM.margin||b.x+b.width>ROOM.width+ROOM.margin||b.y+b.height>ROOM.depth+ROOM.margin)
   issues.push({code:'OUT_OF_BOUNDS',severity:'error',assetIds:[a.id],message:a.id+' extends beyond the room boundary.'});
 }
 for(let i=0;i<assets.length;i++)for(let j=i+1;j<assets.length;j++){
  const a=assets[i],b=assets[j];
  if(a.solid&&b.solid&&overlaps(a,b))issues.push({code:'OVERLAP',severity:'error',assetIds:[a.id,b.id],message:a.id+' overlaps '+b.id+'.'});
 }
 return issues;
}
export function serializeAssetManifest(assets:AssetDefinition[]){
 return JSON.stringify({schemaVersion:1,coordinateSystem:'isometric-2:1',gridCellWorldUnits:32,room:ROOM,assets},null,2);
}
