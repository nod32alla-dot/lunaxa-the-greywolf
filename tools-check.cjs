const fs = require('node:fs');
const src = fs.readFileSync('src/main.ts', 'utf8');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

const checks = {
  phaser: src.includes("import Phaser from 'phaser'"),
  movement: src.includes('180*dt'),
  combat: src.includes('hitEnemy(e,damage)') && src.includes('critical?1.6'),
  dodge: src.includes('this.dodge()'),
  proceduralLoot: src.includes('makeItem(tier)'),
  xp: src.includes('gainXP(n:number)'),
  branchingQuest: src.includes("resolveQuest('protect')") && src.includes("resolveQuest('guard')") && src.includes("resolveQuest('expose')"),
  saving: src.includes('localStorage.setItem(KEY,JSON.stringify(this.save))'),
  inventory: src.includes('panelInventory'),
  crafting: src.includes('TEMPER WEAPON'),
  reputation: src.includes('this.save.reputation'),
  contractClaim: src.includes('contractClaimed') && src.includes('65 crowns'),
  skillEffects: src.includes('this.save.skills.quickstep*.2') && src.includes('luck=this.save.skills.tracker') && src.includes('this.save.skills.edge*4'),
  lootAffixes: src.includes('Wolfsbane') && src.includes('Predator’s Instinct'),
  legendaryEffect: src.includes("i?.rarity==='Legendary'") && src.includes('this.save.maxHealth*.04'),
  questEvidenceGate: src.includes("this.save.flags.dispatchFound&&this.save.quest==='investigating'"),
  healing: src.includes('useDraught()') && src.includes("materials['Healing Draught']"),
  dynamicHud: src.includes('this.hudStats.setText'),
  electron: fs.existsSync('electron/main.cjs'),
  installer: Boolean(pkg.scripts['dist:win']) && pkg.build.win.target.includes('nsis')
};

console.log('Lunaxa source checks:');
for (const [name, passed] of Object.entries(checks)) {
  console.log((passed ? 'PASS ' : 'FAIL ') + name);
}
const failed = Object.entries(checks).filter(([, passed]) => !passed);
if (failed.length) {
  console.error('Failed checks: ' + failed.map(([name]) => name).join(', '));
  process.exit(1);
}
console.log('All static feature checks passed.');
