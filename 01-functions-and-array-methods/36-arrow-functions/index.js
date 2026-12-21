// arrow functions = a concise way to write function expressions good for simple functions
//      that you use only once (parameters) => some code

// const hello = function (){
//     console.log("Hello");
// }

const hello = (name, age) => console.log(`Hello, ${name}! You are ${age} years old`);

hello("Messi", 20);

// setTimeout(() => console.log("I love you!"),3000);

const numbers = [ 1, 2, 3, 4, 5, 6];
const squares = numbers.map((element) => Math.pow(element, 2));
const cubes = numbers.map((element) => Math.pow(element, 3));
const evenNum = numbers.filter((element) => element%2 === 0);
const oddNum = numbers.filter((element) => element %2 != 0); 
const total = numbers.reduce((accumulator, element) => accumulator + element)
console.log(squares);
console.log(cubes);
console.log(evenNum);
console.log(oddNum);
console.log(total);


// 1. Single parameter + implicit return
const double = x => x * 2;

// 2. Multiple parameters + implicit return
const add = (a, b) => a + b;

// 3. No parameters (parentheses required)
const getGreeting = () => "Hello";

// 4. Block body (explicit `return` required)
const formatScore = (name, score) => {
    const label = score >= 80 ? "Pass" : "Review";
    return `${name}: ${label}`;
};

// 5. Returning an object literal (wrap in parentheses)
const makeItem = (id, title) => ({ id, title, done: false });

