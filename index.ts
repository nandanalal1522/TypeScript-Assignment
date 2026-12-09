import {Rocket} from "./rocket.js";

export interface Payload{
    masskg: number;
}

export class Astronaut implements Payload{
    masskg: number;
    name: string;

    constructor(masskg:number, name:string){
        this.masskg=masskg;
        this.name=name;
    }
}

export class Cargo implements Payload{
    masskg: number;
    material: string;

    constructor(masskg:number, material:string){
        this.masskg=masskg;
        this.material=material;
    }

}

const rocket = new Rocket("Falcon",1000);

const astronaut1 = new Astronaut(80,"Alex");
const astronaut2 = new Astronaut(90,"Sam");

const cargo1 = new Cargo(200,"Food");
const cargo2 = new Cargo(300,"Equipment");

const cargo3 = new Cargo(400, "Tools");

console.log(rocket.addAstronaut(astronaut1));
console.log(rocket.addAstronaut(astronaut2));

console.log(rocket.addCargo(cargo1));
console.log(rocket.addCargo(cargo2));
console.log(rocket.addCargo(cargo3));

console.log("Current Rocket Mass:", rocket.currentMassKg());

