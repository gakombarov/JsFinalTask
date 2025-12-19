import Player from './Player.js';
import { Sword } from '../weapons/Sword.js';
import { Knife } from '../weapons/Knife.js';
import { Arm } from '../weapons/Arm.js';

export default class Warrior extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 120;
    this.speed = 2;
    this.description = 'Воин';
    this.weapon = new Sword();
    this.weaponSequence = [Sword, Knife, Arm];
    this.currentWeaponIndex = 0;
  }

  takeDamage(damage) {
    const actualDamage = Math.max(0, damage);
    const healthPercent = (this.life / 120) * 100;
    if (healthPercent < 50 && this.getLuck() > 0.8 && this.magic > 0) {
      this.magic = Math.max(0, this.magic - actualDamage);
    } else {
      this.life = Math.max(0, this.life - actualDamage);
    }
    return this;
  }

  changeWeapon() {
    if (this.currentWeaponIndex < this.weaponSequence.length - 1) {
      this.currentWeaponIndex += 1;
      const WeaponClass = this.weaponSequence[this.currentWeaponIndex];
      this.weapon = new WeaponClass();
    }
  }
}
