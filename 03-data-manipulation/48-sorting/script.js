// sort() = method used to sort elements of an array in place.
//          Sorts elements as strings in lexicographic order, not 
//          alphabetical lexicographic = (alphabet + numbers + symbols) as strings

// let numbers = [1, 10, 2, 9, 3, 8, 4, 7, 5, 6]

// numbers.sort((a,b) => b - a);
// console.log(numbers)

// const people = [
//     {name: "messi", age: 39, gpa: 1.5}, 
//     {name: "ronaldo", age: 30, gpa: 3.2}, 
//     {name: "neymar", age: 23, gpa: 1.2}, 
//     {name: "lamine", age: 19, gpa: 2.2}
// ]

// people.sort((a,b) => b.gpa - a.gpa);
// console.log(people)

// people.sort((a, b) => b.name.localeCompare(a.name))
// console.log(people)

// 1. sorting numbers
const nums = [10, 24, 2, 9, 1, 31];

const asc = [...nums].sort((a,b) => a - b);
const dasc = [...nums].sort((a,b) => b - a);

console.log(asc);
console.log(dasc);

// 2. sorting strings
const names = ["Limey", "LengAng", "Kimseang", "Pharoth"];
const sortedNames = [...names].sort((a, b) => a.localeCompare(b));
const reversedSort = [...names].sort((a, b) => b.localeCompare(a));


// object by a field + tie-breaker
const players = [
    {name: "Limey", score: 88},
    {name: "LengAng", score: 95},
    {name: "Pharoth", score: 95},
];

const leaderBoard = [...players].sort((a,b) => {
    if (b.score !== a.score) return b.score - a.score; // highest score first 
    return a.name.localeCompare(b.name) // A-Z tie-breaker
})


console.log(sortedNames)
console.log(reversedSort)
console.log(leaderBoard)

const tasks = [
    { title: "Lab", priority: 2 }, 
    { title: "Quiz", priority: 1 }, 
    { title: "Essay", priority: 2 }
];

const sortedTask = [...tasks].sort((a, b) => {
    if (a.priority !== b.priority){
        return a.priority - b.priority;
    }
    return a.title.localeCompare(b.title);
});

console.log(sortedTask);