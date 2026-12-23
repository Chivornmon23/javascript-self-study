//super = keyword is used in classes to call the constructor or access
//      the properties and methods of a partent (superclass)
//      this = this object
//      super = the parent

// class Animal{
//     constructor(name, age){
//         this.name = name; 
//         this.age = age;
//     }
//     move(speed){
//         console.log(`The ${this.name} moves at a speed of ${speed}mph`)
//     }
// }
// class Rabbit extends Animal{
//     constructor(name, age, runSpeed){
//         super(name, age);
//         // this.name = name;
//         // this.age = age;
//         this.runSpeed = runSpeed;
//     }
//     run(){
//         console.log(`This ${this.name} can run.`)
//         super.move(this.runSpeed); 
//     }
// }
// class Fish extends Animal{
//     constructor (name, age, swimSpeed){
//         super(name, age);
//         // this.name = name;
//         // this.age = age;
//         this.swimSpeed = swimSpeed;
//     }

//     swim(){
//         console.log(`This ${this.name} can swim.`)
//         super.move(this.swimSpeed)
//     }
// }
// class Hawk extends Animal{
//     constructor(name, age, flySpeed){
//         super(name, age);
//         // this.name = name; 
//         // this.age = age;
//         this.flySpeed = flySpeed;
//     }

//     fly(){
//         console.log(`This ${this.name} can fly.`)
//         super.move(this.flySpeed)
//     }
// }

// const rabbit = new Rabbit("rabbit", 1, 25);
// const fish = new Fish("fish", 2, 12);
// const hawk = new Hawk("hawk", 3, 50); 

// console.log(rabbit)
// console.log(fish)
// console.log(hawk)

// console.log(hawk.name)
// console.log(hawk.age)
// console.log(hawk.flySpeed)

// console.log(fish.name)
// console.log(fish.age)
// console.log(fish.swimSpeed)

// console.log(rabbit.name)
// console.log(rabbit.age)
// console.log(rabbit.runSpeed)

// hawk.fly();
// fish.swim();
// rabbit.run();

class Person{
    static role = "Person";

    constructor(firstName){
        this.firstName = firstName;
    }
    
    describe(){
        return `${Person.role}: ${this.firstName}`
    }
}
class Student extends Person{
    static role = "Student";

    constructor(firstName, level){
        super(firstName);
        this.level = level;
    }

    describe(){
        return `${super.describe()} (Level: ${this.level})`;
    }

    static describeRole(){
        return `${super.role} (Level: ${this.role})`
    }
}
class Mentor extends Person {
    static label = "Mentor";

    constructor(firstName, track) {
        super(firstName);
        this.track = track;
    }

    intro() {
        return `${super.intro()} (${this.track})`;
    }

    static badge() {
        return `${super.label} -> ${this.label}`;
    }
}

const Limey = new Student("Limey", "5A");
console.log(Limey.describe());
console.log(Student.describeRole());