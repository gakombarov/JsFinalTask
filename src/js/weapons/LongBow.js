import { Bow } from './Bow.js';

export class LongBow extends Bow {
    constructor() {
        super();
        this.name = 'Длинный лук';
        this.range = 4;
        this.attack = 15;
    }
}