// .map() = accepts a callback and applies that function to each element of an array, 
//          then return a new array

// const numbers = [1, 2, 3, 4, 5];
// const squares = numbers.map(square);
// const cubes = numbers.map(cube);
// console.log(cubes)
// console.log(squares);

// function square(element){
//     return Math.pow(element, 2)
// }

// function cube(element){
//     return Math.pow(element, 3)
// }

// const students = ["Spongebob", "Patrick", "Squidward", "Sandy"];
// const studentsUpper = students.map(upperCase);
// const studentsLower = students.map(lowerCase)

// console.log(studentsLower);
// console.log(studentsUpper);

// function upperCase(element){
//     return element.toUpperCase();
// }
// function lowerCase(element){
//     return element.toLowerCase();
// }

// const dates = ["2024-1-10", "2006-1-26", "2006-4-23"];
// const formattedDates = dates.map(formatDates);
// console.log(formattedDates);
// function formatDates(element){
//     const parts = element.split("-");
//     return `${parts[1]}/${parts[2]}/${parts[0]}`
// }

// const numbers = [1, 2, 3, 4, 5];
// const squares = numbers.map(square)

// console.log(cubes)
// console.log(squares)

// function square(element){
//     return Math.pow(element, 2)
// }

// function cubes(element){
//     return Math.pow(element, 3)
// }


// let numbers = [1, 2, 3, 4, 5];

// let doubled = numbers.map(function (element){
//     return element * 2;
// });

// console.log(doubled); 
// console.log(numbers);

let num = [1, 2, 3, 4, 5];

let squares = num.map(square)

console.log(squares)

function square(element){
    return Math.pow(element, 2)
}

console.log("Real Application of map.()")

const students = [
    { id: 101, name: "Dara", score: 99},
    { id: 102, name: "Sopha", score: 93},
    {id: 103, name: "Vibol", score: 92}
];

const leaderboardRows = students.map((student, index) => ({
    rank: index + 1,
    label: `#${index + 1} ${student.name} (${student.score}pts)`
}))

console.log(leaderboardRows)
