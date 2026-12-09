import { Payload,Astronaut,Cargo } from "./index.js";

export class Rocket{
    name: string;
    totalcapacitykg: number;
    cargoitems: Cargo[] = [];
    astronauts: Astronaut[] = [];

    constructor(name:string, totalcapacitykg:number){
        this.name=name;
        this.totalcapacitykg=totalcapacitykg
    }

    sumMass(items: Payload[]): number{
        let total=0;
        for(let item of items){
            total= total+item.masskg;
        }
        return total;
    }

    currentMassKg(): number{
        return this.sumMass(this.astronauts)+ this.sumMass(this.cargoitems);
    }
    
    canAdd(item: Payload): boolean{
        return this.currentMassKg() + item.masskg <= this.totalcapacitykg
    }

    addCargo(cargo: Cargo): boolean{
        if(this.canAdd(cargo)){
            this.cargoitems.push(cargo);
            return true;
        }

        return false;
    }

    addAstronaut(astronaut: Astronaut): boolean{
        if(this.canAdd(astronaut)){
            this.astronauts.push(astronaut);
            return true;
        }

        return false
    }
}

