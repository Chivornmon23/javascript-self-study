// // .reduce() = reduce the elements of an array to a single value 

// const prices = [5, 30, 10, 25, 15, 20];

// const total = prices.reduce(sum);

// console.log(`$${total.toFixed(2)}`);

// function sum(accumulator, element){
//     return accumulator  + element;

// }

// const grades = [75, 50, 90, 80, 65, 95];

// const maximum = grades.reduce(getMax);
// console.log(maximum);

// function getMax(accumulator, element){
//     return Math.max(accumulator, element)
// }

// signature and parameters

// array.reduce((accumulator, element, index, array) => {
//     return nextAccumulator;
// }, initialValue);

// let minutes = [30, 45, 40];

// let total = minutes.reduce((accumulator, element) => {
//     return accumulator + element;
// }, 0);

// console.log(total)

// let cart = [15, 25, 30]

// function addTotal(accumulator, element){
//     return accumulator + element;
// }

// let total = cart.reduce(addTotal, 10)

// console.log(total)

// let statuses = ["todo", "done", "todo", "doing", "done", "todo"];

// function countStatuses(counts, status){
//     counts[status] = (counts[status] || 0) + 1;
//     return counts;
// }

// let summary = statuses.reduce(countStatuses, {});

// console.log(summary);

let statuses = ["cat", "dog", "dog", "cat", "messi", "bro", "car"]; 

// function countStatuses(counts, status){
//     counts[status] = (counts[status] || 0) + 1;
//     return counts;
// }

// let summary = statuses.reduce(countStatuses)
function countStatuses(counts, status){
    let current = counts.get(status) ?? 0;
    counts.set(status, current + 1);
    return counts;
}
let summary = statuses.reduce(countStatuses, new Map());

console.log(summary);