import Player from './Player.js';
import { Bow } from '../weapons/Bow.js';
import { Knife } from '../weapons/Knife.js';
import { Arm } from '../weapons/Arm.js';

export default class Archer extends Player {
  constructor(position, name) {
    super(position, name);
    this.life = 80;
    this.magic = 35;
    this.agility = 10;
    this.attack = 5;
    this.description = 'Лучник';
    this.weapon = new Bow();
    this.weaponSequence = [Bow, Knife, Arm];
    this.currentWeaponIndex = 0;
  }

  getDamage(distance) {
    const weaponRange = this.weapon.range;
    if (distance > weaponRange) return 0;
    const weaponDamage = this.weapon.getDamage();
    return (this.attack + weaponDamage) * this.getLuck() * distance / weaponRange;
  }

  changeWeapon() {
    if (this.currentWeaponIndex < this.weaponSequence.length - 1) {
      this.currentWeaponIndex += 1;
      const WeaponClass = this.weaponSequence[this.currentWeaponIndex];
      this.weapon = new WeaponClass();
    }
  }
}
