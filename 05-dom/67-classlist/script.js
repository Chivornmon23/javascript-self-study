// const roster = document.querySelector("#roster"); 

// roster.addEventListener("click", (event) => {
//     const player = event.target.closest("li.player");
//     if(!player) return;

//     player.classList.toggle("selected");
//     player.classList.replace("bench", "active");
//     player.classList.add("captain");
//     player.classList.remove("captain");

//     if(player.classList.contains("selected")){
//         console.log(player.textContent.trim());
//     }
// });

const roster = document.querySelector("#roster");

roster.addEventListener("click", (event) => {
  const player = event.target.closest("li.player");
  if (!player) return;

  const isSelected = player.classList.toggle("selected");
});