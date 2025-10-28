import { Coffee } from "./interface";

export class SimpleCofee implements Coffee {
  getCost(): number {
   return 50;
  }

  getDiscription(): void {
    console.log('Simeple Coffee');
  }
}
