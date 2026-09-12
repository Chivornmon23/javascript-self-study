// sort() = method used to sort elements of an array in place.
//          Sorts elements as strings in lexicographic order, not 
//          alphabetical lexicographic = (alphabet + numbers + symbols) as strings

let numbers = [1, 10, 2, 9, 3, 8, 4, 7, 5, 6]

numbers.sort((a,b) => b - a);
console.log(numbers)

const people = [
    {name: "messi", age: 39, gpa: 1.5}, 
    {name: "ronaldo", age: 30, gpa: 3.2}, 
    {name: "neymar", age: 23, gpa: 1.2}, 
    {name: "lamine", age: 19, gpa: 2.2}
]

people.sort((a,b) => b.gpa - a.gpa);
console.log(people)

people.sort((a, b) => b.name.localeCompare(a.name))
console.log(people)