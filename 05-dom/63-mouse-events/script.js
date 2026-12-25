// const roster = document.querySelector("#roster");

// roster.addEventListener("click", (event) => {
//     const item = event.target.closest("li");

//     if (!item) return;
//     console.log(item.textContent);
// });

// const roster = document.querySelector("#roster");

// roster.addEventListener("click", (event) => {
//     const item = event.target.closest("li");

//     if(!item) return;
//     console.log(item.textContent);
// });

// const roster = document.querySelector("#roster");

// roster.addEventListener("click", (event) => {
//     const player = event.target.closest("li.player");
//     if (!player) return;

//     const current = roster.querySelector(".selected"); 
//     if(current) current.classList.remove("selected");

//     player.classList.add("selected");
//     console.log("Toggled: ", player.querySelector("span").textContent);
// });

// const roster = document.querySelector("#roster");

// roster.addEventListener("click", (event) => {
//     const player = event.target.closest("li.player");
//     if (!player) return;

//     const current = roster.querySelector(".selected");
//     if (current) current.classList.remove("selected"); 

//     player.classList.add("selected");
//     console.log("Toggle: ", player.querySelector("span").textContent);
// });

const roster = document.querySelector("#roster");

roster.addEventListener("click", (event) => {
    const player = event.target.closest("li.player");

    if(!player) return;

    const current = roster.querySelector(".selected");
    if(current) current.classList.remove("selected"); 

    player.classList.add("selected");
    console.log("Toggle: ", player.querySelector("span").textContent);
})