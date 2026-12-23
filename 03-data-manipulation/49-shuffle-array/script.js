
// function shuffleArray(items){
//     const copy = [...items]; // keep original untouched 

//     for (let i = copy.length - 1; i > 0; i--){
//         const j = Math.floor(Math.random() * (i + 1));
//         [copy[i], copy[j]] = [copy[j], copy[i]]; // destructing swap 
//     }

//     return copy;
// }
// const deck = ["Limey", "Phaaroth", "LengAng", "Kimseang"];
// const shuffled = shuffleArray(deck);

// console.log(shuffled);
// console.log(deck);

// function shuffleArray(items){
//     const copy = [...items];

//     for(let i = copy.length - 1; i > 0; i--){
//         const j = Math.floor(Math.random() * (i + 1));
//         [copy[i], copy[j]] = [copy[j], copy[i]];
//     }

//     return copy;
// };

// const deck = ["L", "I", "miss", "you", "so", "much", "!"]
// const shuffled = shuffleArray(deck);

// console.log(shuffled);