// Object = A collection of related properties and/or methods can represent real world
//      objects (people, products, places)
//      object = {key:value,
//                function()}

// const person1 = { 
//     firstName: "Messi",
//     lastName: "Leo", 
//     age: 39,
//     isEmployed: true,
//     sayHello: function(){console.log("Hi! I am Messi!")},
//     sayBye: function(){console.log("Goodbye!")} 
// }

// const person2 = { 
//     firstName: "Neymar",
//     lastName: "Junior", 
//     age: 39,
//     isEmployed: true,
//     sayHello: function(){console.log("Hi! I am Neymar!")},
//     sayBye: function(){console.log("Goodbye!")} 
// }

// const course = {
//     code: "COSC 251",
//     instructor: " ",
//     credits: 3, 
//     isActive: true,
//     summary(){
//         return `${this.code} is taught by ${this.instructor} with (${this.credits}credits)`
//     }
// }
// // Dot vs. bracket access
// console.log(course.code);
// console.log(course["isActive"])

// course.instructor = "Dr. Lou";
// course.credits = 2;

// console.log(course.summary());

// const tank = {
//     volumeLiters: 60,
//     speciesCount: 0,
//     addFish(count){
//         this.speciesCount += count;
//         return this.speciesCount;
//     }
// }; 

// function setSpec(obj, fieldName, fieldValue){
//     obj[fieldName] = fieldValue;
// }
// setSpec(tank, "filterType", "canister");

// console.log(tank)

const person1 = {
    firstName: "Messi", 
    lastName: "Leo",
    age: 39,
    isEmployed: true,
    sayMessi: () => {console.log("Hi! I am MessiTheGoat!")},
}

const person2 = {
    firstName: "Chivorn",
    lastName: "Lionel",
    age: 21,
    isEmployed: false,
    sayMessi: () => {console.log("Hi! I am ChivornTheGut!")}
}

console.log(person1.firstName)
console.log(person2.firstName)
