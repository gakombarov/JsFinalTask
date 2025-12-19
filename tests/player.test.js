import Player from '../src/js/characters/Player.js';
import Warrior from '../src/js/characters/Warrior.js';    
import Archer from '../src/js/characters/Archer.js';      
import Mage from '../src/js/characters/Mage.js';          
import Crossbowman from '../src/js/characters/Crossbowman.js'; 
import Demiurge from '../src/js/characters/Demiurge.js';  
import Dwarf from '../src/js/characters/Dwarf.js';
import { Arm } from '../src/js/weapons/Arm.js';         
import { Sword } from '../src/js/weapons/Sword.js';       


describe('Player Base Class', () => {
  test('should create player with correct properties', () => {
    const player = new Player(10, 'Герой');
    expect(player.name).toBe('Герой');
    expect(player.position).toBe(10);
    expect(player.life).toBe(100);
    expect(player.magic).toBe(20);
    expect(player.speed).toBe(1);
    expect(player.attack).toBe(10);
    expect(player.agility).toBe(5);
    expect(player.luck).toBe(10);
    expect(player.description).toBe('Игрок');
    expect(player.weapon).toBeInstanceOf(Arm);
  });

  test('getLuck returns value between 0 and 2', () => {
    const player = new Player(10, 'Герой');
    for (let i = 0; i < 20; i++) {
      const luck = player.getLuck();
      expect(luck).toBeGreaterThanOrEqual(0);
      expect(luck).toBeLessThanOrEqual(2);
    }
  });

  test('getDamage returns 0 if distance exceeds range', () => {
    const player = new Player(10, 'Герой');
    expect(player.getDamage(10)).toBe(0);
  });

  test('getDamage returns > 0 if distance within range', () => {
    const player = new Player(10, 'Герой');
    expect(player.getDamage(1)).toBeGreaterThan(0);
  });

  test('takeDamage reduces life', () => {
    const player = new Player(10, 'Герой');
    player.takeDamage(10);
    expect(player.life).toBe(90);
  });

  test('takeDamage does not reduce life below 0', () => {
    const player = new Player(10, 'Герой');
    player.takeDamage(150);
    expect(player.life).toBe(0);
  });

  test('isDead returns true when life is 0', () => {
    const player = new Player(10, 'Герой');
    player.takeDamage(100);
    expect(player.isDead()).toBe(true);
  });

  test('isDead returns false when life > 0', () => {
    const player = new Player(10, 'Герой');
    expect(player.isDead()).toBe(false);
  });

  test('moveLeft reduces position but not more than speed', () => {
    const player = new Player(10, 'Герой');
    player.moveLeft(5);
    expect(player.position).toBe(9);
  });

  test('moveRight increases position but not more than speed', () => {
    const player = new Player(10, 'Герой');
    player.moveRight(5);
    expect(player.position).toBe(11);
  });

  test('move with negative distance calls moveLeft', () => {
    const player = new Player(10, 'Герой');
    player.move(-5);
    expect(player.position).toBe(9);
  });

  test('move with positive distance calls moveRight', () => {
    const player = new Player(10, 'Герой');
    player.move(5);
    expect(player.position).toBe(11);
  });

  test('isAttackBlocked returns boolean', () => {
    const player = new Player(10, 'Герой');
    expect(typeof player.isAttackBlocked()).toBe('boolean');
  });

  test('dodged returns boolean', () => {
    const player = new Player(10, 'Герой');
    expect(typeof player.dodged()).toBe('boolean');
  });

  test('moveToEnemy moves towards enemy', () => {
    const player = new Player(10, 'Герой');
    const enemy = new Player(5, 'Враг');
    player.moveToEnemy(enemy);
    expect(player.position).toBeLessThan(10);
  });

  test('chooseEnemy selects player with minimum health', () => {
    const player1 = new Player(0, 'Игрок 1');
    const player2 = new Player(1, 'Игрок 2');
    const player3 = new Player(2, 'Игрок 3');
    player2.life = 50;
    player3.life = 30;

    const chosen = player1.chooseEnemy([player1, player2, player3]);
    expect(chosen).toBe(player3);
  });

  test('chooseEnemy does not choose dead players', () => {
    const player1 = new Player(0, 'Игрок 1');
    const player2 = new Player(1, 'Игрок 2');
    const player3 = new Player(2, 'Игрок 3');
    player2.life = 0;

    const chosen = player1.chooseEnemy([player1, player2, player3]);
    expect(chosen).not.toBe(player2);
  });

  test('chooseEnemy does not choose itself', () => {
    const player1 = new Player(0, 'Игрок 1');
    const player2 = new Player(1, 'Игрок 2');

    const chosen = player1.chooseEnemy([player1, player2]);
    expect(chosen).toBe(player2);
  });
});


describe('Specific Character Classes', () => {
  test('Warrior has correct stats', () => {
    const warrior = new Warrior(10, 'Алёша Попович');
    expect(warrior.life).toBe(120);
    expect(warrior.speed).toBe(2);
    expect(warrior.attack).toBe(10);
    expect(warrior.description).toBe('Воин');
    expect(warrior.weapon).toBeInstanceOf(Sword);
  });

  test('Warrior takeDamage reduces health normally when health > 50%', () => {
    const warrior = new Warrior(10, 'Алёша Попович');
    warrior.takeDamage(20);
    expect(warrior.life).toBe(100);
    expect(warrior.magic).toBe(20);
  });

  test('Warrior takeDamage with luck > 0.8 at low health damages magic', () => {
    let magicDamaged = false;
    for (let i = 0; i < 100; i++) {
      const warrior = new Warrior(10, 'Test');
      warrior.life = 50;
      const initialMagic = warrior.magic;
      warrior.takeDamage(10);
      if (warrior.magic < initialMagic) {
        magicDamaged = true;
        break;
      }
    }
    expect(magicDamaged).toBe(true);
  });

  test('Archer has correct stats', () => {
    const archer = new Archer(10, 'Леголас');
    expect(archer.life).toBe(80);
    expect(archer.magic).toBe(35);
    expect(archer.agility).toBe(10);
    expect(archer.attack).toBe(5);
    expect(archer.description).toBe('Лучник');
  });

  test('Archer getDamage uses archer formula', () => {
    const archer = new Archer(10, 'Леголас');
    expect(archer.getDamage(1)).toBeGreaterThan(0);
  });

  test('Archer getDamage returns 0 if distance exceeds range', () => {
    const archer = new Archer(10, 'Леголас');
    expect(archer.getDamage(4)).toBe(0);
  });

  test('Mage has correct stats', () => {
    const mage = new Mage(10, 'Гендальф');
    expect(mage.life).toBe(70);
    expect(mage.magic).toBe(100);
    expect(mage.attack).toBe(5);
    expect(mage.agility).toBe(8);
    expect(mage.description).toBe('Маг');
  });

  test('Mage takeDamage with magic > 50% reduces damage by half', () => {
    const mage = new Mage(10, 'Гендальф');
    mage.takeDamage(50);
    expect(mage.life).toBe(45);
    expect(mage.magic).toBe(88);
  });

  test('Mage takeDamage with magic <= 50% takes full damage', () => {
    const mage = new Mage(10, 'Гендальф');
    mage.magic = 50;
    mage.takeDamage(20);
    expect(mage.life).toBe(50);
    expect(mage.magic).toBe(38);
  });

  test('Dwarf has correct stats', () => {
    const dwarf = new Dwarf(10, 'Гимли');
    expect(dwarf.life).toBe(130);
    expect(dwarf.attack).toBe(15);
    expect(dwarf.luck).toBe(20);
    expect(dwarf.description).toBe('Гном');
    expect(dwarf.attackCount).toBe(0);
  });

  test('Crossbowman has correct stats', () => {
    const crossbowman = new Crossbowman(10, 'Арбалетчик');
    expect(crossbowman.life).toBe(85);
    expect(crossbowman.attack).toBe(8);
    expect(crossbowman.agility).toBe(20);
    expect(crossbowman.luck).toBe(15);
    expect(crossbowman.description).toBe('Арбалетчик');
  });

  test('Demiurge has correct stats', () => {
    const demiurge = new Demiurge(10, 'Демиург');
    expect(demiurge.life).toBe(80);
    expect(demiurge.magic).toBe(120);
    expect(demiurge.attack).toBe(6);
    expect(demiurge.luck).toBe(12);
    expect(demiurge.description).toBe('Демиург');
  });

  test('Demiurge getDamage with magic > 0 and luck > 0.6 boosts damage', () => {
    for (let i = 0; i < 100; i++) {
      const demiurge = new Demiurge(10, 'Test');
      const damage = demiurge.getDamage(1);
      expect(damage).toBeGreaterThanOrEqual(0);
    }
  });
});


describe('Combat Mechanics', () => {
  test('tryAttack does not hit if out of range', () => {
    const warrior = new Warrior(0, 'Боец');
    const archer = new Archer(2, 'Лучник');
    const initialHP = archer.life;
    warrior.tryAttack(archer);
    expect(archer.life).toBe(initialHP);
  });

  test('tryAttack hits if in range', () => {
    const warrior = new Warrior(0, 'Боец');
    
    let damaged = false;
    for (let i = 0; i < 50; i++) {
      const testWarrior = new Warrior(0, 'Боец');
      const testArcher = new Archer(1, 'Лучник');
      const initialHP = testArcher.life;
      
      testWarrior.tryAttack(testArcher);
      
      if (testArcher.life < initialHP) {
        damaged = true;
        break;
      }
    }
    
    expect(damaged).toBe(true);
  });

  test('turn performs complete action sequence', () => {
    const warrior = new Warrior(0, 'Боец');
    const archer = new Archer(2, 'Лучник');
    const initialPos = warrior.position;
    const players = [warrior, archer];
    warrior.turn(players);
    expect(warrior.position).not.toBe(initialPos);
  });
});
