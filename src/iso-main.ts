import Phaser from 'phaser';
import './style.css';
import { IsometricFrosthollowScene } from './iso/scene';
import { MattsonInteriorScene } from './iso/mattson-interior-scene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-root',
  width: 1280,
  height: 720,
  backgroundColor: '#17231f',
  pixelArt: true,
  roundPixels: true,
  antialias: false,
  scene: [IsometricFrosthollowScene, MattsonInteriorScene],
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
};
new Phaser.Game(config);
