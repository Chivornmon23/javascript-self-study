// walking up, down, and sideways through elements from a node you already selected.

const target = document.querySelector("#target");

console.log(target.parentElement.id);
console.log(target.previousElementSibling.textContent);


const tar = document.querySelector("#tar");

console.log(tar.childElementCount)
console.log(tar.nextElementSibling.textContent)
console.log(tar.previousElementSibling.textContent)
// console.log(target.nextElementSibling.textContent);