import { Coffee } from "./interface";

abstract class CoffeeDecorator implements Coffee {
    protected innerObj: Coffee;

    constructor(obj: Coffee)  {
        this.innerObj = obj;
    }

    abstract getCost(): number;
    abstract getDiscription(): void;
}

export class MilkDecorator extends CoffeeDecorator {
    constructor(obj: Coffee) {
        super(obj);
    }

    getCost(): number {
        return this.innerObj.getCost() + 20;
    }

    getDiscription(): void {
        this.innerObj.getDiscription();
        console.log('with milk');
    }
}

export class WhippedCreamDecorator extends CoffeeDecorator {
    constructor(obj : Coffee) {
        super(obj);
    }

    getCost(): number {
        return this.innerObj.getCost() + 30;
    }

    getDiscription(): void {
        this.innerObj.getDiscription();
        console.log('with whipeped cream');
    }
}