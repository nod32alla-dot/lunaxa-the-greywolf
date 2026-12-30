import Phaser from 'phaser';
import { gridToScreen, gridDistance, normalizeGridVector, type GridPoint } from './iso-math';
import { moveWithGridCollision, navigationKey } from './navigation';
import { EDRIN_POSITION, FROSTHOLLOW_PROPS, FROSTHOLLOW_SIZE, ISO_ORIGIN, MARA_POSITION, START_POSITION } from './frosthollow-layout';

type NpcId = 'edrin' | 'mara';
interface Npc { id: NpcId; name: string; position: GridPoint; texture: string }

export class IsometricFrosthollowScene extends Phaser.Scene {
  private map!: Phaser.Tilemaps.Tilemap;
  private origin = { ...ISO_ORIGIN };
  private player!: Phaser.GameObjects.Image;
  private playerMoving = false;
  private readonly playerRenderScale = 0.56;
  private playerDirection: 'front' | 'back' | 'side' = 'front';
  private playerGrid: GridPoint = { ...START_POSITION };
  private npcs: Npc[] = [
    { id: 'edrin', name: 'Edrin', position: EDRIN_POSITION, texture: 'edrin-iso' },
    { id: 'mara', name: 'Mara', position: MARA_POSITION, texture: 'mara-iso' },
  ];
  private npcSprites: Phaser.GameObjects.Image[] = [];
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private dialogue?: Phaser.GameObjects.Container;
  private objective!: Phaser.GameObjects.Text;
  private prompt!: Phaser.GameObjects.Text;
  private status!: Phaser.GameObjects.Text;
  private edrinSpoken = false;
  private maraSpoken = false;
  private moveSpeed = 2.7;
  private blocked = new Set<string>();

  constructor() { super('IsometricFrosthollowScene'); }

  preload(): void {
    this.load.tilemapTiledJSON('frosthollow-iso', '/maps/frosthollow.json');
    this.load.image('frosthollow-tiles', '/assets/iso/frosthollow-tiles.svg');
    this.load.image('mattson-house-iso', '/assets/iso/mattson-house.svg');
    this.load.image('oak-iso', '/assets/iso/oak.svg');
    this.load.image('well-iso', '/assets/iso/well.svg');
    this.load.image('ray-front', '/assets/iso/ray-front.svg');
    this.load.image('ray-back', '/assets/iso/ray-back.svg');
    this.load.image('ray-side', '/assets/iso/ray-side.svg');
    this.load.image('edrin-iso', '/assets/iso/edrin.svg');
    this.load.image('mara-iso', '/assets/iso/mara.svg');
    this.load.image('fence-iso', '/assets/iso/fence.svg');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#17231f');
    this.map = this.make.tilemap({ key: 'frosthollow-iso' });
    const tileset = this.map.addTilesetImage('frosthollow-tiles', 'frosthollow-tiles', 64, 32, 0, 0);
    if (!tileset) throw new Error('Frosthollow tileset could not be loaded.');
    const ground = this.map.createLayer('Ground', tileset, 0, 0);
    const path = this.map.createLayer('Path', tileset, 0, 0);
    if (!ground || !path) throw new Error('Frosthollow Tiled layers are missing.');
    ground.setDepth(0);
    path.setDepth(1);
    const firstTile = ground.tileToWorldXY(0, 0);
    this.origin = { x: firstTile.x + 32, y: firstTile.y + 16 };
    this.buildBlockedCells();
    this.createProps();
    this.createNpcs();
    const start = gridToScreen(this.playerGrid, this.origin);
    this.player = this.add.image(start.x, start.y, 'ray-front').setOrigin(0.5, 0.92).setScale(this.playerRenderScale).setDepth(100 + start.y);
    this.cameras.main.setBounds(0, 0, 1280, 720);
    this.cameras.main.setZoom(1.12);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.12);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.keys = this.input.keyboard!.addKeys('W,A,S,D,E,ESC') as Record<string, Phaser.Input.Keyboard.Key>;
    this.createHud();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.dialogue?.destroy());
  }

  private buildBlockedCells(): void {
    for (const prop of FROSTHOLLOW_PROPS) {
      for (const cell of prop.solidCells) this.blocked.add(this.cellKey(cell.col, cell.row));
    }
  }

  private cellKey(col: number, row: number): string { return navigationKey(Math.floor(col), Math.floor(row)); }

  private createProps(): void {
    for (const prop of FROSTHOLLOW_PROPS) {
      const point = gridToScreen(prop.at, this.origin);
      const texture = prop.kind === 'house' ? 'mattson-house-iso'
        : prop.kind === 'tree' ? 'oak-iso'
        : prop.kind === 'well' ? 'well-iso' : 'fence-iso';
      const image = this.add.image(point.x, point.y, texture).setOrigin(0.5, prop.kind === 'house' ? 0.91 : 0.9);
      if (prop.scale) image.setScale(prop.scale);
      image.setDepth(100 + point.y);
    }
  }

  private createNpcs(): void {
    for (const npc of this.npcs) {
      const point = gridToScreen(npc.position, this.origin);
      const sprite = this.add.image(point.x, point.y, npc.texture).setOrigin(0.5, 0.88).setDepth(100 + point.y);
      this.npcSprites.push(sprite);
      this.add.text(point.x, point.y - 52, npc.name, {
        fontFamily: 'monospace', fontSize: '13px', color: '#f2e6c9',
        stroke: '#17211d', strokeThickness: 4,
      }).setOrigin(0.5).setDepth(500 + point.y);
    }
  }

  private createHud(): void {
    const panel = this.add.graphics().setScrollFactor(0).setDepth(2000);
    panel.fillStyle(0x101a18, 0.88).fillRoundedRect(18, 18, 280, 86, 10);
    panel.lineStyle(2, 0x8b7958, 0.8).strokeRoundedRect(18, 18, 280, 86, 10);
    this.add.text(34, 29, 'LUNAXA  /  FROSTHOLLOW', {
      fontFamily: 'monospace', fontSize: '14px', color: '#e9c98b',
    }).setScrollFactor(0).setDepth(2001);
    this.status = this.add.text(34, 56, 'THE MATTSON HOMESTEAD', {
      fontFamily: 'monospace', fontSize: '11px', color: '#d5d9c7',
    }).setScrollFactor(0).setDepth(2001);
    this.objective = this.add.text(22, 650, 'OBJECTIVE  •  Find Edrin in the courtyard', {
      fontFamily: 'monospace', fontSize: '14px', color: '#f3e8cf',
      backgroundColor: '#101a18dd', padding: { x: 12, y: 9 },
    }).setScrollFactor(0).setDepth(2001);
    this.prompt = this.add.text(640, 620, '', {
      fontFamily: 'monospace', fontSize: '14px', color: '#f4d59a',
      backgroundColor: '#101a18dd', padding: { x: 10, y: 7 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(2001);
    this.add.text(1258, 24, 'W/A/S/D MOVE   •   E INTERACT', {
      fontFamily: 'monospace', fontSize: '11px', color: '#c4c9b6',
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(2001);
  }

  private nearestNpc(): Npc | undefined {
    return this.npcs
      .map(npc => ({ npc, distance: gridDistance(this.playerGrid, npc.position) }))
      .filter(item => item.distance <= 1.55)
      .sort((a, b) => a.distance - b.distance)[0]?.npc;
  }

  private interact(npc: Npc): void {
    if (npc.id === 'edrin') {
      this.edrinSpoken = true;
      this.status.setText('RAY HAS RETURNED HOME');
      this.objective.setText('OBJECTIVE  •  Speak with Mara near the village gate');
      this.showDialogue('Edrin', 'Ray. The house has waited long enough for your footsteps. Your place here is unchanged, though the island beyond these walls has not been so still.');
    } else {
      if (!this.edrinSpoken) {
        this.showDialogue('Mara', 'The quartermaster has a word for you. Edrin asked that you speak with him first.');
        return;
      }
      this.maraSpoken = true;
      this.objective.setText('QUEST STARTED  •  The Last Passenger');
      this.status.setText('THE LAST PASSENGER');
      this.showDialogue('Mara', 'Good. I have a dispatch that never reached its destination. Find the trail, learn who was travelling, and bring the truth back to me. We will settle the rest together.');
    }
  }

  private showDialogue(speaker: string, line: string): void {
    this.dialogue?.destroy();
    const panel = this.add.container(0, 0).setScrollFactor(0).setDepth(3000);
    const bg = this.add.graphics();
    bg.fillStyle(0x101815, 0.97).fillRoundedRect(180, 500, 920, 166, 12);
    bg.lineStyle(2, 0xb99a65, 0.95).strokeRoundedRect(180, 500, 920, 166, 12);
    const name = this.add.text(208, 520, speaker.toUpperCase(), {
      fontFamily: 'monospace', fontSize: '15px', color: '#e9c98b',
    });
    const body = this.add.text(208, 552, line, {
      fontFamily: 'Georgia, serif', fontSize: '19px', color: '#eee5d2',
      wordWrap: { width: 860 }, lineSpacing: 5,
    });
    const hint = this.add.text(1060, 628, 'E / ESC  CLOSE', {
      fontFamily: 'monospace', fontSize: '11px', color: '#b5bda9',
    }).setOrigin(1, 0);
    panel.add([bg, name, body, hint]);
    this.dialogue = panel;
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta, 34) / 1000;
    if (this.dialogue) {
      if (Phaser.Input.Keyboard.JustDown(this.keys.E) || Phaser.Input.Keyboard.JustDown(this.keys.ESC)) this.dialogue.destroy();
      if (!this.dialogue.scene) this.dialogue = undefined;
      return;
    }
    const up = this.keys.W.isDown || this.cursors.up.isDown;
    const left = this.keys.A.isDown || this.cursors.left.isDown;
    const down = this.keys.S.isDown || this.cursors.down.isDown;
    const right = this.keys.D.isDown || this.cursors.right.isDown;
    const colAxis = (down ? 1 : 0) - (up ? 1 : 0);
    const rowAxis = (right ? 1 : 0) - (left ? 1 : 0);
    const vector = normalizeGridVector(colAxis, rowAxis);
    this.playerMoving = vector.col !== 0 || vector.row !== 0;
    if (this.playerMoving) {
      const delta = { col: vector.col * this.moveSpeed * dt, row: vector.row * this.moveSpeed * dt };
      this.playerGrid = moveWithGridCollision({ width: FROSTHOLLOW_SIZE.width, height: FROSTHOLLOW_SIZE.height, blocked: this.blocked }, this.playerGrid, delta, 0.18);
      const movingPoint = gridToScreen(this.playerGrid, this.origin);
      this.player.setPosition(movingPoint.x, movingPoint.y);
      const direction = Math.abs(vector.col) > Math.abs(vector.row) ? (vector.col > 0 ? 'front' : 'back') : 'side';
      if (direction !== this.playerDirection) {
        this.playerDirection = direction;
        this.player.setTexture(direction === 'side' ? 'ray-side' : direction === 'back' ? 'ray-back' : 'ray-front');
      }
      this.player.setFlipX(vector.row < 0 && direction === 'side');
      this.player.setDepth(100 + movingPoint.y);
    }
    // Keep the feet locked to the isometric grid while adding a restrained breathing/step cycle.
    const renderPoint = gridToScreen(this.playerGrid, this.origin);
    const gait = this.playerMoving ? Math.sin(_time * 0.018) : Math.sin(_time * 0.0028) * 0.18;
    const bob = this.playerMoving ? Math.abs(gait) * 1.35 : gait * 0.45;
    this.player.setPosition(renderPoint.x, renderPoint.y + bob);
    this.player.setScale(this.playerRenderScale, this.playerRenderScale * (1 + (this.playerMoving ? gait * 0.035 : gait * 0.012)));
    this.player.setDepth(100 + renderPoint.y);
    const npc = this.nearestNpc();
    const houseDoor: GridPoint = { col: 6.5, row: 6.5 };
    const nearHouse = gridDistance(this.playerGrid, houseDoor) <= 1.15;
    this.prompt.setText(nearHouse ? 'E  •  Enter the Mattson house' : npc ? `E  •  Speak with ${npc.name}` : '');
    if (nearHouse && Phaser.Input.Keyboard.JustDown(this.keys.E)) this.scene.start('MattsonInteriorScene');
    else if (npc && Phaser.Input.Keyboard.JustDown(this.keys.E)) this.interact(npc);
    if (this.maraSpoken && this.edrinSpoken) this.objective.setText('OBJECTIVE  •  Follow Mara’s dispatch lead beyond Frosthollow');
  }
}
