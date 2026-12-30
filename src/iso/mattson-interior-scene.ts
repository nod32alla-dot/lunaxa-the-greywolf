import Phaser from 'phaser';
import { gridToScreen, gridDistance, normalizeGridVector, type GridPoint } from './iso-math';
import { moveWithGridCollision, type NavigationGrid } from './navigation';

const SIZE = { width: 12, height: 8 };
const ORIGIN = { x: 640, y: 170 };
const START: GridPoint = { col: 5.5, row: 6.4 };
const EXIT: GridPoint = { col: 5.5, row: 7.05 };
const BLOCKED = new Set<string>(['0,0','1,0','2,0','3,0','4,0','5,0','6,0','7,0','8,0','9,0','10,0','11,0','0,1','11,1','0,2','11,2','0,3','11,3','0,4','11,4','0,5','11,5','0,6','11,6','0,7','1,7','2,7','3,7','4,7','6,7','7,7','8,7','9,7','10,7','11,7','2,1','3,1','8,1','9,1','2,2','3,2','8,2','9,2','2,4','3,4','8,3','9,3','8,4','9,4','2,5','3,5']);
const grid: NavigationGrid = { width: SIZE.width, height: SIZE.height, blocked: BLOCKED };
type StoryObject = { id: 'portrait' | 'letter' | 'blade'; label: string; at: GridPoint; line: string };

export class MattsonInteriorScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Image;
  private playerDirection: 'front' | 'back' | 'side' = 'front';
  private playerGrid: GridPoint = { ...START };
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private prompt!: Phaser.GameObjects.Text;
  private objective!: Phaser.GameObjects.Text;
  private dialogue?: Phaser.GameObjects.Container;
  private moveSpeed = 2.65;
  private readonly playerRenderScale = 0.56;
  private objects: StoryObject[] = [
    { id: 'portrait', label: 'family portrait', at: { col: 4.5, row: 2.5 }, line: 'The Mattson family portrait. Ray is there, younger and solemn, standing between the people who chose to call him their own. The frame has been dusted recently.' },
    { id: 'letter', label: 'old letter', at: { col: 7.5, row: 2.5 }, line: 'A folded letter, its edges softened by years. The handwriting is familiar, but the last lines have been crossed out. Someone did not want this message read.' },
    { id: 'blade', label: 'keepsake blade', at: { col: 9.5, row: 5.5 }, line: 'A practice blade from Ray’s years under the Mattson roof. The grip is worn smooth. It is not a weapon fit for the road, but it carries the memory of his first lessons.' },
  ];
  constructor() { super('MattsonInteriorScene'); }
  preload(): void { this.load.image('ray-int-front', '/assets/iso/ray-front.svg'); this.load.image('ray-int-back', '/assets/iso/ray-back.svg'); this.load.image('ray-int-side', '/assets/iso/ray-side.svg'); }
  create(): void {
    this.cameras.main.setBackgroundColor('#1b211d'); this.drawRoom(); this.drawFurniture(); this.drawStoryObjects();
    const p = gridToScreen(this.playerGrid, ORIGIN);
    this.player = this.add.image(p.x, p.y, 'ray-int-front').setOrigin(0.5, 0.92).setScale(this.playerRenderScale).setDepth(1000 + p.y);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,E,ESC') as Record<string, Phaser.Input.Keyboard.Key>;
    this.createHud(); this.cameras.main.setZoom(1.08); this.cameras.main.centerOn(640, 390);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.dialogue?.destroy());
  }
  private diamond(x:number,y:number,fill:number):void {
    const g=this.add.graphics(); g.fillStyle(fill,1); g.lineStyle(1,0x514331,0.8); g.beginPath(); g.moveTo(x,y-16); g.lineTo(x+32,y); g.lineTo(x,y+16); g.lineTo(x-32,y); g.closePath(); g.fillPath(); g.strokePath();
  }
  private drawRoom():void {
    for(let row=0;row<SIZE.height;row++) for(let col=0;col<SIZE.width;col++) { const p=gridToScreen({col:col+0.5,row:row+0.5},ORIGIN); this.diamond(p.x,p.y,(col+row)%2?0x78634a:0x846e52); }
    const w=this.add.graphics();
    w.fillStyle(0x493b30,1).fillPoints([{x:448,y:40},{x:832,y:40},{x:832,y:154},{x:448,y:154}],true);
    w.fillStyle(0x6b5540,1).fillPoints([{x:448,y:40},{x:640,y:136},{x:640,y:174},{x:448,y:78}],true);
    w.fillStyle(0x5a4635,1).fillPoints([{x:640,y:136},{x:832,y:40},{x:832,y:78},{x:640,y:174}],true);
    w.lineStyle(5,0x2d2923,1); w.lineBetween(448,40,640,136); w.lineBetween(640,136,832,40); w.lineBetween(448,78,640,174); w.lineBetween(640,174,832,78);
    for(let x=480;x<=800;x+=64){w.lineStyle(5,0x34291f,1);w.lineBetween(x,56,x,96);}
    w.fillStyle(0x243b45,1).fillRect(588,57,104,46); w.lineStyle(5,0x2d2119,1).strokeRect(588,57,104,46); w.lineStyle(3,0x9b7a50,1); w.lineBetween(640,59,640,101); w.lineBetween(590,80,690,80);
    w.fillStyle(0x29231e,1).fillRoundedRect(474,74,82,83,5); w.fillStyle(0x8b6a4a,1).fillRect(468,145,94,12); w.fillStyle(0xe28a3d,1).fillTriangle(490,142,512,98,530,142); w.fillStyle(0xffd27a,1).fillTriangle(503,142,518,112,526,142); w.lineStyle(3,0x39291f,1).strokeRect(474,74,82,83);
    w.fillStyle(0x51463a,1).fillPoints([{x:448,y:78},{x:640,y:174},{x:640,y:190},{x:448,y:94}],true); w.fillPoints([{x:640,y:174},{x:832,y:78},{x:832,y:94},{x:640,y:190}],true);
  }
  private furniture(x:number,y:number,type:string):void {
    const g=this.add.graphics();
    if(type==='rug'){g.fillStyle(0x743e35,1).fillPoints([{x,y:y-24},{x:x+58,y:y-8},{x,y:y+8},{x:x-58,y:y-8}],true);g.lineStyle(2,0xd1aa72,1).strokePoints([{x,y:y-24},{x:x+58,y:y-8},{x,y:y+8},{x:x-58,y:y-8}],true);}
    else if(type==='table'){g.fillStyle(0x3c291d,1).fillPoints([{x,y:y-20},{x:x+40,y:y-8},{x,y:y+5},{x:x-40,y:y-8}],true);g.fillStyle(0x765035,1).fillPoints([{x,y:y-27},{x:x+40,y:y-15},{x,y:y-2},{x:x-40,y:y-15}],true);g.fillStyle(0x34251b,1).fillRect(x-27,y-12,5,27);g.fillRect(x+22,y-4,5,27);}
    else if(type==='cabinet'){g.fillStyle(0x38291f,1).fillRect(x-26,y-52,52,48);g.fillStyle(0x765238,1).fillRect(x-23,y-49,46,41);g.lineStyle(2,0x2b2119,1).strokeRect(x-26,y-52,52,48);g.lineStyle(2,0x39281b,1);g.lineBetween(x,y-48,x,y-9);g.fillStyle(0xd5b06e,1).fillCircle(x-5,y-29,2);g.fillCircle(x+5,y-29,2);}
    else if(type==='bed'){g.fillStyle(0x34271e,1).fillPoints([{x:x-44,y:y-32},{x:x+18,y:y-12},{x:x+18,y:y+16},{x:x-44,y:y-4}],true);g.fillStyle(0x8e7456,1).fillPoints([{x:x-42,y:y-34},{x:x+18,y:y-14},{x:x+18,y:y+5},{x:x-42,y:y-15}],true);g.fillStyle(0xd8c7a7,1).fillPoints([{x:x-37,y:y-30},{x:x-8,y:y-20},{x:x-8,y:y-10},{x:x-37,y:y-20}],true);}
    else if(type==='chair'){g.fillStyle(0x4a3020,1).fillRect(x-12,y-24,24,25);g.fillStyle(0x815735,1).fillRect(x-12,y-32,24,10);g.fillStyle(0x39261b,1).fillRect(x-10,y-1,4,14);g.fillRect(x+6,y-1,4,14);}
    else {g.fillStyle(0x77503a,1).fillRect(x-12,y-12,24,12);g.fillStyle(0x31553b,1).fillCircle(x,y-27,15);g.fillStyle(0x557b4c,1).fillCircle(x-9,y-35,9);g.fillCircle(x+10,y-34,9);}
    g.setDepth(400+y);
  }
  private drawFurniture():void { const at=(c:number,r:number)=>gridToScreen({col:c,row:r},ORIGIN); let p=at(6,4);this.furniture(p.x,p.y,'rug');p=at(6,4);this.furniture(p.x,p.y-4,'table');p=at(4.1,4.7);this.furniture(p.x,p.y,'chair');p=at(7.9,4.7);this.furniture(p.x,p.y,'chair');p=at(3.4,2.3);this.furniture(p.x,p.y,'cabinet');p=at(9.4,2.8);this.furniture(p.x,p.y,'bed');p=at(9.8,5.4);this.furniture(p.x,p.y,'plant'); }
  private drawStoryObjects():void { for(const item of this.objects){const p=gridToScreen(item.at,ORIGIN);const g=this.add.graphics().setDepth(600+p.y);if(item.id==='portrait'){g.fillStyle(0x2b2119,1).fillRect(p.x-17,p.y-43,34,38);g.fillStyle(0xb28b55,1).fillRect(p.x-13,p.y-39,26,30);g.fillStyle(0x3a4b45,1).fillCircle(p.x,p.y-29,7);}else if(item.id==='letter'){g.fillStyle(0xe0d0a8,1).fillPoints([{x:p.x-12,y:p.y-7},{x:p.x+9,y:p.y-13},{x:p.x+14,y:p.y+1},{x:p.x-7,y:p.y+7}],true);g.lineStyle(1,0x765b3c,1).lineBetween(p.x-6,p.y-4,p.x+7,p.y-7);}else{g.lineStyle(5,0xc0b8a3,1).lineBetween(p.x-13,p.y-10,p.x+12,p.y+5);g.lineStyle(2,0x6b4930,1).lineBetween(p.x-13,p.y-10,p.x-18,p.y-14);}} }
  private createHud():void {const p=this.add.graphics().setScrollFactor(0).setDepth(2000);p.fillStyle(0x111916,0.92).fillRoundedRect(18,18,300,84,9);p.lineStyle(2,0xb18b58,0.8).strokeRoundedRect(18,18,300,84,9);this.add.text(34,29,'LUNAXA  /  MATTSON HOUSE',{fontFamily:'monospace',fontSize:'14px',color:'#e9c98b'}).setScrollFactor(0).setDepth(2001);this.add.text(34,57,'THE ROOM REMEMBERS',{fontFamily:'monospace',fontSize:'11px',color:'#d5d9c7'}).setScrollFactor(0).setDepth(2001);this.objective=this.add.text(22,650,'OBJECTIVE  •  Explore the house',{fontFamily:'monospace',fontSize:'14px',color:'#f3e8cf',backgroundColor:'#101a18dd',padding:{x:12,y:9}}).setScrollFactor(0).setDepth(2001);this.prompt=this.add.text(640,610,'',{fontFamily:'monospace',fontSize:'14px',color:'#f4d59a',backgroundColor:'#101a18dd',padding:{x:10,y:7}}).setOrigin(0.5).setScrollFactor(0).setDepth(2001);this.add.text(1258,24,'W/A/S/D MOVE  •  E INTERACT  •  ESC CLOSE',{fontFamily:'monospace',fontSize:'11px',color:'#c4c9b6'}).setOrigin(1,0).setScrollFactor(0).setDepth(2001);}
  private nearby():StoryObject|undefined{return this.objects.map(o=>({o,d:gridDistance(this.playerGrid,o.at)})).filter(v=>v.d<1.25).sort((a,b)=>a.d-b.d)[0]?.o;}
  private showDialogue(speaker:string,line:string):void{this.dialogue?.destroy();const panel=this.add.container(0,0).setScrollFactor(0).setDepth(3000);const bg=this.add.graphics();bg.fillStyle(0x101815,0.97).fillRoundedRect(180,500,920,166,12);bg.lineStyle(2,0xb99a65,0.95).strokeRoundedRect(180,500,920,166,12);panel.add([bg,this.add.text(208,520,speaker.toUpperCase(),{fontFamily:'monospace',fontSize:'15px',color:'#e9c98b'}),this.add.text(208,552,line,{fontFamily:'Georgia, serif',fontSize:'19px',color:'#eee5d2',wordWrap:{width:860},lineSpacing:5}),this.add.text(1060,628,'E / ESC  CLOSE',{fontFamily:'monospace',fontSize:'11px',color:'#b5bda9'}).setOrigin(1,0)]);this.dialogue=panel;}
  update(_time:number,delta:number):void{if(this.dialogue){if(Phaser.Input.Keyboard.JustDown(this.keys.E)||Phaser.Input.Keyboard.JustDown(this.keys.ESC))this.dialogue.destroy();if(!this.dialogue.scene)this.dialogue=undefined;return;}const dt=Math.min(delta,34)/1000;const col=(this.keys.S.isDown||this.cursors.down.isDown?1:0)-(this.keys.W.isDown||this.cursors.up.isDown?1:0);const row=(this.keys.D.isDown||this.cursors.right.isDown?1:0)-(this.keys.A.isDown||this.cursors.left.isDown?1:0);const v=normalizeGridVector(col,row);if(v.col||v.row){this.playerGrid=moveWithGridCollision(grid,this.playerGrid,{col:v.col*this.moveSpeed*dt,row:v.row*this.moveSpeed*dt},0.17);const p=gridToScreen(this.playerGrid,ORIGIN);this.player.setPosition(p.x,p.y).setDepth(1000+p.y);
      const direction = Math.abs(v.col) > Math.abs(v.row) ? (v.col > 0 ? 'front' : 'back') : 'side';
      if (direction !== this.playerDirection) { this.playerDirection = direction; this.player.setTexture(direction === 'side' ? 'ray-int-side' : direction === 'back' ? 'ray-int-back' : 'ray-int-front'); }
      this.player.setFlipX(v.row < 0 && direction === 'side');
}const renderPoint=gridToScreen(this.playerGrid,ORIGIN);const moving=Boolean(this.keys.W.isDown||this.keys.A.isDown||this.keys.S.isDown||this.keys.D.isDown||this.cursors.up.isDown||this.cursors.down.isDown||this.cursors.left.isDown||this.cursors.right.isDown);const gait=moving?Math.sin(_time*0.018):Math.sin(_time*0.0028)*0.18;const bob=moving?Math.abs(gait)*1.35:gait*0.45;this.player.setPosition(renderPoint.x,renderPoint.y+bob).setScale(this.playerRenderScale,this.playerRenderScale*(1+(moving?gait*0.035:gait*0.012))).setDepth(1000+renderPoint.y);const item=this.nearby();const atExit=gridDistance(this.playerGrid,EXIT)<1.0;this.prompt.setText(item?'E  •  Inspect '+item.label:atExit?'E  •  Leave the house':'');if(item&&Phaser.Input.Keyboard.JustDown(this.keys.E)){this.objective.setText('OBJECTIVE  •  The house holds pieces of Ray’s past');this.showDialogue('Ray',item.line);}else if(atExit&&Phaser.Input.Keyboard.JustDown(this.keys.E)){this.scene.start('IsometricFrosthollowScene');}}
}
