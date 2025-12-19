import { Arm } from '../weapons/Arm.js';

export default class Player {
  constructor(position, name) {
    this.life = 100;
    this.magic = 20;
    this.speed = 1;
    this.attack = 10;
    this.agility = 5;
    this.luck = 10;
    this.description = 'Игрок';
    this.weapon = new Arm();
    this.position = position;
    this.name = name;
    this.attackCount = 0;
  }

  getLuck() {
    const randomNumber = Math.random() * 100;
    return (randomNumber + this.luck) / 100;
  }

  getDamage(distance) {
    const weaponRange = this.weapon.range;
    if (distance > weaponRange) return 0;
    const weaponDamage = this.weapon.getDamage();
    return (this.attack + weaponDamage) * this.getLuck() / distance;
  }

  takeDamage(damage) {
    const actualDamage = Math.max(0, damage);
    this.life = Math.max(0, this.life - actualDamage);
    return this;
  }

  isDead() {
    return this.life === 0;
  }

  moveLeft(distance) {
    const maxDistance = this.speed;
    const actualDistance = Math.min(distance, maxDistance);
    this.position -= actualDistance;
    return this;
  }

  moveRight(distance) {
    const maxDistance = this.speed;
    const actualDistance = Math.min(distance, maxDistance);
    this.position += actualDistance;
    return this;
  }

  move(distance) {
    if (distance < 0) this.moveLeft(Math.abs(distance));
    else this.moveRight(distance);
    return this;
  }

  isAttackBlocked() {
    return this.getLuck() > (100 - this.luck) / 100;
  }

  dodged() {
    return this.getLuck() > (100 - this.agility - this.speed * 3) / 100;
  }

  takeAttack(damage) {
    if (this.isAttackBlocked()) {
      this.weapon.takeDamage(damage);
    } else if (!this.dodged()) {
      this.takeDamage(damage);
    }
    this.checkWeapon();
    return this;
  }

  checkWeapon() {
    if (this.weapon.isBroken()) {
      this.changeWeapon();
    }
  }

  changeWeapon() {}

  tryAttack(enemy) {
    const distance = Math.abs(this.position - enemy.position);
    if (distance > this.weapon.range) return this;

    const weaponDamage = 10 * this.getLuck();
    this.weapon.takeDamage(weaponDamage);

    let damage = this.getDamage(distance);
    if (this.position === enemy.position) {
      enemy.position += 1;
      damage *= 2;
    }
    enemy.takeAttack(damage);
    return this;
  }

  chooseEnemy(players) {
    const enemies = players.filter(p => !p.isDead() && p !== this);
    
    if (enemies.length === 0) {
      return null;
    }
    
    return enemies.reduce((minPlayer, player) => {
      return player.life < minPlayer.life ? player : minPlayer;
    });
  }

  moveToEnemy(enemy) {
    const distance = this.position - enemy.position;
    if (distance > 0) this.moveLeft(Math.abs(distance));
    else if (distance < 0) this.moveRight(Math.abs(distance));
    return this;
  }

  turn(players) {
    if (this.isDead()) return this;
    const enemy = this.chooseEnemy(players);
    if (enemy) {
      this.moveToEnemy(enemy);
      this.tryAttack(enemy);
    }
    return this;
  }
}
