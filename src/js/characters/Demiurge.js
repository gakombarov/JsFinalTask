import Mage from './Mage.js';
import { StormStaff } from '../weapons/StormStaff.js';
import { Knife } from '../weapons/Knife.js';
import { Arm } from '../weapons/Arm.js';

export default class Demiurge extends Mage {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 120;
    this.attack = 6;
    this.luck = 12;
    this.description = 'Демиург';
    this.weapon = new StormStaff();
    this.weaponSequence = [StormStaff, Knife, Arm];
    this.currentWeaponIndex = 0;
  }

  getDamage(distance) {
    const weaponRange = this.weapon.range;
    if (distance > weaponRange) return 0;
    const weaponDamage = this.weapon.getDamage();
    let damage = (this.attack + weaponDamage) * this.getLuck() / distance;
    
    if (this.magic > 0 && this.getLuck() > 0.6) {
      damage *= 1.5;
    }
    return damage;
  }
}
