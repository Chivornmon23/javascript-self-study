const roster = document.querySelector("#roster"); 

// 1. Static vs live: snapshot taken at query time
const items = roster.querySelectorAll("li.player");
console.log("Before append: ", items.length); // 2

const newPlayer = document.createElement("li"); 
newPlayer.className = "player";
newPlayer.textContent = "Lionel Messi";
roster.append(newPlayer); 

console.log("State NodeList length: ", items.length); // 2
console.log("Fresh query length: ", roster.querySelectorAll("li.player").length); // 3

// 2. Array-like, not an Array
console.log(items instanceof NodeList); // true
console.log(Array.isArray(items));
console.log("First item: ", items[0]?.textContent.trim());

// items.forEach((item, index) => {
//     console.log(`forEach #${index}: `, item.textContent.trim());
// });

items.forEach((item, index) => {
    console.log(`forEach#${index}: `, item.textContent.trim());
});

for(const item of items){
    console.log("for...of: ", item.textContent.trim());
}

// items.map

// 3. convert to a real Array when you need .map() / .filter()
// const fromArrayNames = Array.from(items).map((item) => item.textContent.trim());
// const spreadActiveOrFilter = [...items]
//     .map((item) => item.textContent.trim())
//     .filter((name) => name.length > 4);

const fromArrayNames = Array.from(items).map((item) => item.textContent.trim());
const spreadActiveOrFilter = [...items]
    .map((item) => item.textContent.trim())
    .filter((name) => name.length > 4);

console.log("Array.from + map:", fromArrayNames);
console.log("Spread + map + filter: ", spreadActiveOrFilter);