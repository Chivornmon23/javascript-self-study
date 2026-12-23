// const fruits = [
//     {name: "apple", color: "red", calories: 95},
//     {name: "orange", color: "orange", calories: 45},
//     {name: "banana", color: "yellow", calories: 105},
//     {name: "pineapple", color: "yellow", calories: 37},
// ];

// fruits.forEach(fruit => console.log(fruit.name))
// fruits.forEach(fruit => console.log(fruit.color))
// fruits.forEach(fruit => console.log(fruit.calories))

// const fruitNames = fruits.map(fruit => fruit.name)
// const fruitColors = fruits.map(fruit => fruit.color)
// const fruitCalories = fruits.map(fruit => fruit.calories)

// console.log(fruitNames)
// console.log(fruitColors)
// console.log(fruitCalories)

// const assignments = [
//     {id: 1, title: "OS Lab 1", due: "Mon", done: true, points: 10},
//     {id: 2, title: "DB Schema", due: "Wed", done: false, points: 20},
//     {id: 3, title: "Trie Quiz1", due: "Fri", done: false, points: 15}, 

// ];
// // 1. Transform items -> new array
// const titles = assignments.map((item) => item.title);
// const dueDate = assignments.map((item) => item.due);
// const status = assignments.map((item) => item.done);
// const credits = assignments.map((item) => item.points);

// console.log(titles);
// console.log(dueDate);
// console.log(status);
// console.log(credits)


// // 2. keep matching items -> new array
// const pending = assignments.filter((item) => !item.done);
// const highestScore = assignments.filter((item) => item.points > 15);

// // 3. find first match -> object or undefined 
// const nextTask = assignments.find((item) => item.id == 2);

// // 4. Update one item immutably -> new array
// const updated = assignments.map((item) => 
//     item.id === 3 ? {...item, title: "Web II quiz"} : item
// );

// // 5. Aggregate -> single value
// const totalPoints = assignments.reduce((sum, item) => sum + item.points, 0);

// console.log(pending);
// console.log(highestScore)
// console.log(nextTask);
// console.log(updated);
// console.log(totalPoints)



const students = [
    {id: 1, name: "Limey", score: 88, passed: true},
    {id: 2, name: "Dara", score: 62, passed: false},
    {id: 3, name: "Sokha", score: 93, passed: true}
];

const passedStudents = students.filter((student) => student.passed);
const info = students.map((student) => `Student name: ${student.name}, score: ${student.score}`);
const search = students.find((student) => student.id === 2);
const updated = students.map((student) => 
    student.id === 1 ? {...student, score: 100, passed: true} : student
);
const total = students.reduce((sum, student) => sum + student.score, 0);

console.log(passedStudents);
console.log(info);
console.log(search);
console.log(updated);
console.log(total);