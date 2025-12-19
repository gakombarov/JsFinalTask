import Warrior from './Warrior.js';
import { Axe } from '../weapons/Axe.js';
import { Knife } from '../weapons/Knife.js';
import { Arm } from '../weapons/Arm.js';

export default class Dwarf extends Warrior {
  constructor(position, name) {
    super(position, name);
    this.life = 130;
    this.attack = 15;
    this.luck = 20;
    this.description = 'Гном';
    this.weapon = new Axe();
    this.weaponSequence = [Axe, Knife, Arm];
    this.currentWeaponIndex = 0;
    this.attackCount = 0;
  }

  takeAttack(damage) {
    this.attackCount += 1;
    let actualDamage = damage;
    if (this.attackCount % 6 === 0 && this.getLuck() > 0.5) {
      actualDamage /= 2;
    }
    
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(actualDamage);
    } else if (!this.dodged()) {
      this.takeDamage(actualDamage);
    }
    this.checkWeapon();
    return this;
  }
}
