import { Weapon } from '../src/js/weapons/Weapon.js';
import { Arm } from '../src/js/weapons/Arm.js';
import { Sword } from '../src/js/weapons/Sword.js';
import { Bow } from '../src/js/weapons/Bow.js';
import { Knife } from '../src/js/weapons/Knife.js';
import { Staff } from '../src/js/weapons/Staff.js';
import { LongBow } from '../src/js/weapons/LongBow.js';
import { Axe } from '../src/js/weapons/Axe.js';
import { StormStaff } from '../src/js/weapons/StormStaff.js';

describe('Weapon Base Class', () => {
  test('should create weapon with correct properties', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    expect(weapon.name).toBe('Test');
    expect(weapon.attack).toBe(10);
    expect(weapon.durability).toBe(100);
    expect(weapon.range).toBe(2);
  });

  test('takeDamage decreases durability', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    weapon.takeDamage(30);
    expect(weapon.durability).toBe(70);
  });

  test('durability does not go below 0', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    weapon.takeDamage(150);
    expect(weapon.durability).toBe(0);
  });

  test('getDamage returns full attack when durability >= 30%', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    weapon.takeDamage(50); 
    expect(weapon.getDamage()).toBe(10);
  });

  test('getDamage returns half attack when durability < 30%', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    weapon.takeDamage(80); 
    expect(weapon.getDamage()).toBe(5);
  });

  test('getDamage returns 0 when durability is 0', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    weapon.takeDamage(100);
    expect(weapon.getDamage()).toBe(0);
  });

  test('isBroken returns correct value', () => {
    const weapon = new Weapon('Test', 10, 100, 2);
    expect(weapon.isBroken()).toBe(false);
    weapon.takeDamage(100);
    expect(weapon.isBroken()).toBe(true);
  });
});

describe('Specific Weapon Classes', () => {
  test('Arm has Infinity durability', () => {
    const arm = new Arm();
    expect(arm.name).toBe('Рука');
    expect(arm.attack).toBe(1);
    expect(arm.durability).toBe(Infinity);
    expect(arm.range).toBe(1);
    
    arm.takeDamage(1000);
    expect(arm.durability).toBe(Infinity);
    expect(arm.isBroken()).toBe(false);
  });

  test('Sword has correct stats', () => {
    const sword = new Sword();
    expect(sword.name).toBe('Меч');
    expect(sword.attack).toBe(25);
    expect(sword.durability).toBe(500);
    expect(sword.range).toBe(1);
  });

  test('Bow has correct stats', () => {
    const bow = new Bow();
    expect(bow.name).toBe('Лук');
    expect(bow.attack).toBe(10);
    expect(bow.durability).toBe(200);
    expect(bow.range).toBe(3);
  });

  test('Knife has correct stats', () => {
    const knife = new Knife();
    expect(knife.name).toBe('Нож');
    expect(knife.attack).toBe(5);
    expect(knife.durability).toBe(300);
    expect(knife.range).toBe(1);
  });

  test('Staff has correct stats', () => {
    const staff = new Staff();
    expect(staff.name).toBe('Посох');
    expect(staff.attack).toBe(8);
    expect(staff.durability).toBe(300);
    expect(staff.range).toBe(2);
  });
});

describe('Enhanced Weapon Classes', () => {
  test('LongBow inherits from Bow with enhanced stats', () => {
    const longbow = new LongBow();
    expect(longbow instanceof Bow).toBe(true);
    expect(longbow.name).toBe('Длинный лук');
    expect(longbow.attack).toBe(15);
    expect(longbow.range).toBe(4);
    expect(longbow.durability).toBe(200); 
  });

  test('Axe inherits from Sword with enhanced stats', () => {
    const axe = new Axe();
    expect(axe instanceof Sword).toBe(true);
    expect(axe.name).toBe('Секира');
    expect(axe.attack).toBe(27);
    expect(axe.durability).toBe(800);
    expect(axe.range).toBe(1); 
  });

  test('StormStaff inherits from Staff with enhanced stats', () => {
    const stormStaff = new StormStaff();
    expect(stormStaff instanceof Staff).toBe(true);
    expect(stormStaff.name).toBe('Посох Бури');
    expect(stormStaff.attack).toBe(10);
    expect(stormStaff.range).toBe(3);
    expect(stormStaff.durability).toBe(300); 
  });
});