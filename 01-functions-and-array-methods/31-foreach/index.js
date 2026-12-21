// forEach() = method used to iterate over the elements of an array
//              and apply a specified function (callback) to each element


// let numbers = [1, 2, 3, 4, 5];

// numbers.forEach(triple)
// numbers.forEach(double);
// numbers.forEach(display);

// function double(element, index, array){
//     array[index] = element * 2;
// }
// function display(element){
//     console.log(element);
// }

// function triple(element, index, array){
//     array[index] = element * 3;
// }

// let fruits = ["apple", "banana", "orange", "coconut"];
// fruits.forEach(lowerCase);
// // fruits.forEach(upperCase);
// fruits.forEach(capitalize)
// fruits.forEach(display);

// function upperCase(element, index, array){
//     array[index] = element.toUpperCase();
// }
// function lowerCase(element, index, array){
//     array[index] = element.toLowerCase();
// }
// function display(element){
//     console.log(element);
// }
// function capitalize(element, index, array){
//     array[index] = element.charAt(0).toUpperCase() + element.slice(1);
// }

// let x = findMax(1, 123, 500, 115, 44, 88);

// function findMax(){
//     let max = -Infinity;
//     for (let i = 0; i < arguments.length; i++){
//         if (arguments[i] > max){
//             max = arguments[i];
//         }
//     }
//     return max;
// }

// console.log(x + 1) 

// let tasks = ["read notes", "write code", "push commit"];

// tasks.forEach(addNumber);

// function addNumber(element, index, array){
//     array[index] = (index + 1) + ". " + element;
// }
// console.log(tasks)

// let prices = [10, 25, 40];

// // Write a function called applyDiscount(element, index, array)
// // that lowers each price by $5, saves the new price back into array[index],
// // and logs: "Item <index + 1>: $<new price>"
// function applyDiscount(element, index, array){
//     let newPrice = element - 5;
//     array[index] = newPrice;
//     console.log(`Item ${index + 1}: $${newPrice}`)
// }

// prices.forEach(applyDiscount);

let minutes = [30, 45, 40];

function trackChange(element, index, array) {
    if (index === 0) {
        array[index] = element;
        console.log(`Day ${index + 1}: ${element} mins (start)`);
    } else {
        let diff = element - array[index - 1];
        array[index] = diff;
        console.log(`Day ${index + 1}: ${element} mins (diff: ${diff})`);
    }
}

minutes.forEach(trackChange);