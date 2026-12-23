// // // static = keyword that defines properties or methods that belong to a class itself rather than
// // //   the objects created from thaat class (class owns anything static, not the objects)

// // class MathUtil{
// //     static PI = 3.14159;

// //     static getDiameter(radius){
// //         return radius * 2;
// //     }
// //     static getcircumference(radius){
// //         return 2 * this.PI * radius;
// //     }
// //     static getArea(radius){
// //         return this.PI * radius * radius;
// //     }
// // }

// // console.log(MathUtil.PI);
// // console.log(MathUtil.getDiameter(10))
// // console.log(MathUtil.getcircumference(10))
// // console.log(MathUtil.getArea(10))

// // class User{
// //     static userCount = 0;

// //     constructor (username){
// //         this.username = username;
// //         User.userCount++;
// //     }
// //     static getUserCount(){
// //         console.log(`There are ${User.userCount} users online.`)
// //     }
// //     sayHello(){
// //         console.log(`Hello, my username is ${this.username}`)
// //     }
// // }
// // const user1 = new User("Messi")
// // const user2 = new User("Chivorn")
// // const user3 = new User("Ronaldo")
// // const user4 = new User("Neymar")

// // console.log(user1.username)
// // user1.sayHello();
// // console.log(user2.username)
// // user2.sayHello();
// // console.log(user3.username)
// // user3.sayHello();
// // console.log(user4.username)
// // user4.sayHello();

// // User.getUserCount();


// class Car{
//     static currentYear = new Date().getFullYear();
//     static #totalCarsCreated = 0;

//     constructor({make, model, year = Car.currentYear, color = "black"}){
//         this.make = make;
//         this.model = model;
//         this.year = year;
//         this.color = color;

//         Car.#totalCarsCreated += 1;
//     }
    
//     static fromCSV(csvLine){
//         const [make, model, yearText, color] = csvLine.split(",").map((part) => part.trim());
//         return new Car({
//             make,
//             model, 
//             year: yearText ? Number(yearText) : undefined,
//             color: color || undefined
//         });
//     }

//     static isClassic(car){
//         return Car.currrentYear - car.year >= 25;
//     }
//     static get totalCreated(){
//         return Car.#totalCarsCreated;
//     }

//     describe() {
//         return `Car make: ${this.make}, Car model: ${this.model}, Year: ${this.year}, Color: ${this.color}`;
//     }
// }
// const car1 = new Car({ make: "Ford", model: "Mustang", year: 2024, color: "red" });
// const car2 = Car.fromCSV("Toyota, Supra, 1995, silver");

// console.log(car1.describe());              // Car make: Ford, Car model: Mustang, Year: 2024, Color: red
// console.log(Car.isClassic(car1));          // false
// console.log(Car.isClassic(car2));          // true
// console.log(Car.totalCreated);             // 2
// // car1.fromCSV("...");                    // TypeError: not a function on instances


// class Student{
//     constructor(firstName, level){
//         this.firstName = firstName;
//         this.level = level;
//     }
//     static isAdult(age){
//         return age >= 18;
//     }
//     static createGuest(){
//         return new Student("Limey", "Guest")
//     }
// }
// const student = new Student("Limey", "7A");
// const guest = Student.createGuest();
// console.log(guest.firstName);
// console.log(guest.level);

// console.log(student.firstName);
// console.log(Student.isAdult(20))

class Student {
    constructor(firstName, level) {
        this.firstName = firstName;
        this.level = level;
    }

    greet() {
        return `Hi, I'm ${this.firstName} in ${this.level}`;
    }

    static createGuest() {
        return new Student("Limey", "Guest");
    }
}

const limey = new Student("Limey", "5A");
console.log(limey.greet());          // Works: needs one student's data

const guest = Student.createGuest(); // Works: desk makes a guest student
console.log(guest.greet());          // "Hi, I'm Limey in Guest"

// limey.createGuest();              // TypeError: ID cards don't have the desk
