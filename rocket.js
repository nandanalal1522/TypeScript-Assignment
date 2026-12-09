export class Rocket {
    name;
    totalcapacitykg;
    cargoitems = [];
    astronauts = [];
    constructor(name, totalcapacitykg) {
        this.name = name;
        this.totalcapacitykg = totalcapacitykg;
    }
    sumMass(items) {
        let total = 0;
        for (let item of items) {
            total = total + item.masskg;
        }
        return total;
    }
    currentMassKg() {
        return this.sumMass(this.astronauts) + this.sumMass(this.cargoitems);
    }
    canAdd(item) {
        return this.currentMassKg() + item.masskg <= this.totalcapacitykg;
    }
    addCargo(cargo) {
        if (this.canAdd(cargo)) {
            this.cargoitems.push(cargo);
            return true;
        }
        return false;
    }
    addAstronaut(astronaut) {
        if (this.canAdd(astronaut)) {
            this.astronauts.push(astronaut);
            return true;
        }
        return false;
    }
}
