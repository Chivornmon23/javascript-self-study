// // destructuring = extract values from arrays and objects,
// //      then assign them to variables in a convenient way
// //      [] = to perform array destructuring 
// //      {} = to perform object destructuring

// // Example 1
// // swap the value of two variables
// let a = 1; 
// let b = 2;;

// [a,b] = [b,a] 

// console.log(a)
// console.log(b)

// //     Example 2
// // Swap 2 elements in an array

// const colors = ["red", "green", "blue", "black", "white"];

// [colors[0], colors[4]] = [colors[4], colors[0]];

// console.log(colors)

// //Example 3
// // Assign array elements to variables

// const colors1 = ["red", "green", "blue", "black", "white"];

// const [firstColor, secondColor, thirdColor, ...extraColors] = colors;

// console.log(firstColor);
// console.log(secondColor);
// console.log(thirdColor);
// console.log(extraColors);

// // Example 4
// //  Extract values from objects

// const person1 = {
//     firstName: "messi",
//     lastName: "leo",
//     age: 39,
//     job: "footballer"
// }
// const person2 = {
//     firstName: "Ronaldo",
//     lastName: "Christ",
//     age: 32,
//     job: "footballer"
// }

// const {firstName, lastName, age, job} = person1;
// console.log(firstName);
// console.log(lastName);
// console.log(age);
// console.log(job);

// // Example 5
// // Destructure in function parameters

// function displayPerson({firstName, lastName, age, job}){
//     console.log(`name: ${firstName} ${lastName}`)
//     console.log(`age: ${age}`)
//     console.log(`job: ${job}`)
// }
// const person3 = {
//     firstName: "Chivorn",
//     lastName: "MON",
//     age: 20,
//     job: "Unemployed"
// }
// displayPerson(person3);

// const colors = ["red", "green", "blue"];

// const [first, second] = colors;
// console.log(first);
// console.log(second);

// const[, , third] = colors;
// console.log(third);

// const user = {
//     name: "Limey",
//     age: 20,
//     city: "Phnom Penh",
// };

// // const {name, city} = user;
// // console.log(name);
// // console.log(city);

// // rename a variable & set a default value
// // const { name: userName, role = "Student" } = user;
// // console.log(userName); 
// // console.log(role);

// function greet({name, city}) {
//     return `Hi ${name} from ${city}`;
// }
// console.log(greet(user)); 

const course = {
    title: "Operating Systems", 
    credits: 3,
    schedule: {
        day: "Monday",
        room: "D32",
    },
};

const scores = [92, 88, 95, 84];

const {title: coursName, instructor = "TBD"} = course;

// Nested destructuring
// destructure the schedule: {dat, room} from course 
const {
    schedule: {day, room},
} = course;

console.log(`Day: ${day} at ${room}`);

const [first, , ...remainingScores] = scores;
console.log(first);
console.log(remainingScores);