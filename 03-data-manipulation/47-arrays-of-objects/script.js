const fruits = [
    {name: "apple", color: "red", calories: 95},
    {name: "orange", color: "orange", calories: 45},
    {name: "banana", color: "yellow", calories: 105},
    {name: "pineapple", color: "yellow", calories: 37},
];

fruits.forEach(fruit => console.log(fruit.name))
fruits.forEach(fruit => console.log(fruit.color))
fruits.forEach(fruit => console.log(fruit.calories))

const fruitNames = fruits.map(fruit => fruit.name)
const fruitColors = fruits.map(fruit => fruit.color)
const fruitCalories = fruits.map(fruit => fruit.calories)

console.log(fruitNames)
console.log(fruitColors)
console.log(fruitCalories)
