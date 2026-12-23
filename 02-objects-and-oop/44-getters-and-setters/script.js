// // getter = special method that makes a property readable 
// // setter = special method that makes a property writable 

// // validate and modify a value when reading/writing a property

// class Rectangle{
//     constructor(width, height){
//         this.width = width; 
//         this.height = height;
//     }

//     set width(newWidth){
//         if(newWidth > 0){
//             this._width = newWidth 
//             // using the underscore "_" to tell other developer that this is a private property
//         }
//         else{
//             console.error("Width must be a positive number")
//         }
//     }
//     set height(newHeight){
//         if(newHeight > 0){
//             this._height = newHeight
//         }
//         else{
//             console.error("Height must be a positive number")
//         }
//     }

//     get width(){
//         return `${this._width.toFixed(1)}cm`;
//     }
//     get height(){
//         return `${this._height.toFixed(1)}cm`;
//     }

//     get area(){
//         return `${(this._width * this._height).toFixed(1)}cm^2`;
//     }
// }
// const rectangle = new Rectangle(3, 3);
// rectangle.width = 15; 
// rectangle.height = 23
// console.log(`The width of a rectangle: ${rectangle.width}`);
// console.log(`The height of a rectangle: ${rectangle.height}`);
// console.log(`The area of a rectangle ${rectangle.area}`);


// class Person{
//     constructor(firstName, lastName, age){
//         this.firstName = firstName; 
//         this.lastName = lastName;
//         this.age = age;
//     }

//     set firstName(newFirstName){
//         if(typeof newFirstName === "string" && newFirstName.length > 0){
//             this._firstName = newFirstName;
//         }
//         else{
//             console.error("First name must be a non-empty string.")
//         }
//     }
//     set lastName(newLastName){
//         if(typeof newLastName === "string" && newLastName.length > 0){
//             this._lastName = newLastName;
//         }
//         else{
//             console.error("Last name must be a non-empty string.")
//         }
//     }
//     set age(newAge){
//         if(typeof newAge === "number" && newAge >= 0){
//             this._age = newAge;
//         } 
//         else{
//             console.error("Age must be a non-negative number")
//         }
//     }
//     get firstName(){
//         return this._firstName;
//     }
//     get lastName(){
//         return this._lastName;
//     }
//     get fullName(){
//         return this._firstName + " " + this._lastName;
//     }
//     get age(){
//         return this._age;
//     }
// }
// const person = new Person("Chivorn", "Messi", 10);
// console.log(`First name: ${person.firstName}`)
// console.log(`Last name: ${person.lastName}`)
// console.log(`Full Name: ${person.fullName}`)
// console.log(`Age: ${person.age}`)

// // class Learner{
// //     #xp = 0;
// //     constructor(firstName){
// //         this.firstName = firstName;
// //     }

// //     completeLesson(points){
// //         if(points > 0){
// //             this.#xp += points;
// //         }
// //     }
// //     get xp(){
// //         return this.#xp;
// //     }
// // }

// // const limey = new Learner("Limey");
// // limey.completeLesson(50);

// // console.log(limey.firstName); 
// // console.log(`Cannot changed! ${limey.xp}`)

// // class Player{
// //     #goals = 0;
// //     #assists = 0;
// //     #ballonDors = 0;

// //     constructor(name, club){
// //         this.name = name;
// //         this.club = club;
// //     }
// //     scoreGoal(count = 1){
// //         if (count > 0) this.#goals += count;
// //     }
// //     addAssist(count = 1){
// //         if (count > 0) this.#assists += count;
// //     }
// //     winBallonDor(){
// //         this.#ballonDors += 1;
// //     }
// //     get goalContributions(){
// //         return this.#goals + this.#assists;
// //     }
// //     get status(){
// //         return `${this.name}: ${this.#goals} Goals, ${this.#assists} assist (${this.goalContributions}G+A), ${this.#ballonDors} Ballon d'Or`;
// //     }
// // }

// // const messi = new Player("Lionel Messi", "Inter Miami");
// // messi.scoreGoal(2);
// // messi.addAssist(1);
// // messi.winBallonDor();

// // console.log(messi.goalContributions);
// // console.log(messi.status);

// class PlayerStats {
//     #goals = 0; // private instance property
//     #assists = 0; // private instance property
//     #ballonDors = 0; // private instance property

//     static #maxReasonableGoalsPerMatch = 6; // private static property

//     constructor(name) {
//         this.name = name;
//     }

//     static #isValidCount(value, max = Infinity) {
//         return Number.isInteger(value) && value >= 0 && value <= max;
//     }

//     #formatSummary() {
//         const contributions = this.#goals + this.#assists;
//         return `${this.name}: ${this.#goals}G, ${this.#assists}A (${contributions} G+A), ${this.#ballonDors} Ballon d'Or`;
//     }

//     recordMatch(goals, assists) {
//         if (!PlayerStats.#isValidCount(goals, PlayerStats.#maxReasonableGoalsPerMatch)) {
//             throw new RangeError("Invalid goal count for a single match.");
//         }
//         if (!PlayerStats.#isValidCount(assists, 10)) {
//             throw new RangeError("Invalid assist count for a single match.");
//         }
//         this.#goals += goals;
//         this.#assists += assists;
//     }

//     awardBallonDor() {
//         this.#ballonDors += 1;
//     }

//     get report() {
//         return this.#formatSummary();
//     }
// }

// const ronaldo = new PlayerStats("Cristiano Ronaldo");
// ronaldo.recordMatch(2, 1);
// ronaldo.awardBallonDor();

// console.log(ronaldo.report);
// // Cristiano Ronaldo: 2G, 1A (3 G+A), 1 Ballon d'Or
// // ronaldo.#formatSummary();            // SyntaxError: Private field
// // PlayerStats.#isValidCount(2, 6);     // SyntaxError: Private field


class MatchPlayer{
    constructor(name){
        this.name = name;
    }

    impactScore(){
        return 0;
    }
}

class Forward extends MatchPlayer{
    constructor(name, goals, assists){
        super(name);
        this.goals = goals;
        this.assists = assists;
    }

    impactScore(){
        return this.goals * 4 + this.assists * 3;
    }
}

class Goalkeeper extends MatchPlayer{
    constructor(name, saves, cleanSheet){
        super(name);
        this.saves = saves;
        this.cleanSheet = cleanSheet ? 1 : 0;
    }

    impactScore(){
        return this.saves * 0.5 + this.cleanSheet * 6;
    }
}

function printSquadImpact(players){
    for(const player of players){
        console.log(`${player.name}: ${player.impactScore()}`);
    }
}

printSquadImpact([
    new Forward("Lional messi", 2, 1),
    new Goalkeeper("Joan Gracia" , 5, true),
]);