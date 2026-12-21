// constructor = special method for defining the properties and methods of objects

// function Car(make, model, year, color){
//     this.make = make,
//     this.model = model,
//     this.year = year,
//     this.color = color;
// }

// const car1 = new Car ("Ford", "Mustang", 2024, "red");
// const car2 = new Car ("Chevrolet", "Camaro", 2025, "blue");
// const car3 = new Car ("Dodge", "Charger", 2026, "silver");

// console.log(car1.make);
// console.log(car1.model);
// console.log(car1.year);
// console.log(car1.color);

// console.log(car2.make);
// console.log(car2.model);
// console.log(car2.year);
// console.log(car2.color);

// console.log(car3.make);
// console.log(car3.model);
// console.log(car3.year);
// console.log(car3.color);


// 

class Car{
    constructor({make, model, year = new Date().getFullYear(), color = "black" }){
        this.make = make,
        this.model = model,
        this.year = year,
        this.color = color;
    }
    summary(){
        return `Make: ${this.make}, Mode: ${this.model}, Year: ${this.year}, Color: ${this.color}`
    }
}

const car1 = new Car({
    make: "Ford",
    model: "Mustang",
    year: 2024,
})

const car2 = new Car({
    make: "Toyota",
    model: "Chevrolette",
    year: 2022,
    color: "Red"
})

console.log(car1.summary())
console.log(car2.summary())