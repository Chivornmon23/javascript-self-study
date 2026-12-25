// // Core Selectors

// // fastest lookup by unique ID 
// document.getElementById("id"); 

// // return the first matching element 
// document.querySelector("css-selector")

// // return a static NodeList of all matching elements (empty if none--never null)
// document.querySelectorAll("css-selector")

// // legacy live 
// // getElementByClassName 
// // getElementsByTagName

// const title = document.querySelector("#match-title");
// const cardss = document.querySelectorAll(".match-card");

// const firstCardTitle = cards[0]?.querySelector("h2")?.textContent ?? "N/A";

// const activePlayer = document.querySelector("#roster .player.active")?.textContent.trim();
// const players = [...document.querySelectorAll("#roster .player")].map((el) =>
//     el.textContent.trim()
// );

// console.log(activePlayer); // "Limey"
// console.log(players);       // ["Limey", "Mara"]

// const active = document.querySelector("#roster .active");
// const all = document.querySelectorAll("#roster .player");

// console.log(active.textContent); 
// console.log(all.length);

const activePlayer = document.querySelector("#roster .player:nth-child(2)");
const all = document.querySelectorAll("#roster .player");

console.log(activePlayer.textContent)
console.log(all.textContent)
