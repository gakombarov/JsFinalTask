import Warrior from './js/characters/Warrior.js';
import Archer from './js/characters/Archer.js';
import Mage from './js/characters/Mage.js';

const warrior = new Warrior(0, 'Алёша Попович');
const archer = new Archer(5, 'Леголас');
const mage = new Mage(10, 'Гендальф');

const players = [warrior, archer, mage];

console.log('БИТВА НАЧИНАЕТСЯ!\n');

let round = 1;
while (players.filter(p => !p.isDead()).length > 1 && round < 50) {
  console.log(`\n--- Раунд ${round} ---`);
  
  players.forEach(p => {
    if (!p.isDead()) {
      const enemy = p.chooseEnemy(players);
      if (enemy) {
        const oldLife = enemy.life;
        p.moveToEnemy(enemy);
        p.tryAttack(enemy);
        const damage = oldLife - enemy.life;
        
        if (damage > 0) {
          console.log(`${p.name} атакует ${enemy.name}: -${damage.toFixed(1)} урона`);
        }
      }
      console.log(`  ${p.name}: ${p.life.toFixed(0)} HP`);
    }
  });
  
  round++;
}

const winner = players.find(p => !p.isDead());
console.log(`\nПОБЕДИТЕЛЬ: ${winner.name}!\n`);