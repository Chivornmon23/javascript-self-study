// // inheritance = allows a new class to inherit properties and method
// //  from an existing class (parent -> child) helps with code resuability

// class Animal{
//     alive = true;

//     eat(){
//         console.log(`This ${this.name} is eating`);
//     }
//     sleep(){
//         console.log(`This ${this.name} is sleeping`)
//     }
// }

// class Rabbit extends Animal{
//     name = "rabbit";

//     run(){
//         console.log(`This ${this.name} is running.`)
//     }
// }
// class Fish extends Animal{
//     name = "fish";
    
//     swim(){
//         console.log(`This ${this.name} is swimming.`)
//     }
// }
// class Hawk extends Animal{
//     name = "hawk";
    
//     fly(){
//         console.log(`This ${this.name} is flying.`)
//     }
// }

// const rabbit = new Rabbit();
// const fish = new Fish(); 
// const hawk = new Hawk(); 

// console.log(rabbit.alive);
// rabbit.eat();
// rabbit.sleep();

// fish.sleep();
// fish.eat();

// hawk.sleep();
// hawk.eat(); 

// rabbit.run()
// fish.swim()
// hawk.fly()

// class Person{
//     constructor(firstName){
//         this.firstName = firstName;
//     }
//     greet(){
//         return `Hi, I am ${this.firstName}`;
//     }
// }
// class Student extends Person{
//     constructor(firstName, level){
//         super(firstName);
//         this.level = level;
//     }
//     study(){
//         return `${this.firstName} is studying level ${this.level}`;
//     }
// }

// const limey = new Student("Limey", "5A");
// console.log(limey.greet());
// console.log(limey.study());

// class Person{
//     constructor(firstName){
//         this.firstName = firstName;
//     }
//     greet(){
//         return `Hello! I am ${this.firstName}`;
//     }
// }

// class Student extends Person{
//     constructor(firstName, level){
//         super(firstName);
//         this.level = level;
//     }
//     // Override: same method name as Person, custom behavior for Student
//     greet(){
//         return `${super.greet()}, studying in level ${this.level}`;
//     }
// }
// class Teacher extends Person{
//     constructor(firstName, subject){
//         super(firstName);
//         this.subject = subject;
//     }

//     greet(){
//         return `Hi, I am ${this.firstName}, teaching ${this.subject}.`
//     }
// }

// const person = new Person("Limey");
// const student = new Student("limey", "5A");

// console.log(person.greet());
// console.log(student.greet());
// const teacher = new Teacher("Chivorn", "Chemistry")
// console.log(teacher.greet())

// class Person{
//     constructor(firstName, email){
//         this.firstName = firstName;
//         this.email = email;
//     }
//     summary(){
//         return `${this.firstName} (${this.email})`
//     }
// }

// class Staff extends Person{
//     #BaseSalary;

//     constructor(firstName, email, department, baseSalary){
//         super(firstName, email);
//         this.department = department;
//         this.#BaseSalary = baseSalary;
//     }
//     monthlyPay(){
//         return this.#BaseSalary;
//     }
//     summary(){
//         return `${super.summary()} - ${this.department} Staff`
//     }
// }

// class HomeroomTeacher extends Staff{
//     constructor(firstName, email, level, stipend = 150){
//         super(firstName, email, "Academics", 900);
//         this.level = level;
//         this.stipend = stipend;
//         this.students = [];
//     }
//     enroll(studentName){
//         this.students.push(studentName);
//     }
//     monthlyPay(){
//         return super.monthlyPay() + this.stipend;
//     }
//     summary(){
//       return `${super.summary()}, level ${this.level} (${this.students.length} students)`  
//     }
// }

// const limey = new HomeroomTeacher("Limey", "Limey@school.edu", "5A");
// limey.enroll("Dara");
// limey.enroll("Sokha");
// limey.enroll("Chivorn");

// console.log(limey.summary());
// console.log(limey.monthlyPay());