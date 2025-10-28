import { SimpleCofee } from "./Coffee";
import { MilkDecorator, WhippedCreamDecorator } from "./CoffeeDecorator";

const simpleCoffee = new SimpleCofee();
console.log(simpleCoffee.getCost());
simpleCoffee.getDiscription();


// ---with milk ----

const milkCoffee = new MilkDecorator(simpleCoffee);
console.log(milkCoffee.getCost());
milkCoffee.getDiscription();


// --- with whipped cream ----

const fancyCofee = new WhippedCreamDecorator(milkCoffee);
console.log(fancyCofee.getCost());
fancyCofee.getDiscription();