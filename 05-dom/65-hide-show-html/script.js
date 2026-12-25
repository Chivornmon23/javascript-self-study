// const searchInput = document.querySelector("#search");
// const form = document.querySelector("#add-player-form");
// const roster = document.querySelector("#roster");

// form.addEventListener("submit", (event) =>{
//     event.preventDefault();
//     const name = form.elements.playerName.value.trim();
//     if (!name) return;

//     const li = document.createElement("li");
//     li.className = "player";
//     li.textContent = name;
//     roster.append(li); 
//     form.reset();
// }); 

// searchInput.addEventListener("input", () => {
//     const query = searchInput.value.trim().toLowerCase();
//     const items = roster.querySelectorAll("li.player");

//     for(const item of items){
//         const matches = item.textContent.toLowerCase().includes(query);
//         item.hidden = !matches; 
//     }
// });

// const searchInput = document.querySelector("#search");
// const form = document.querySelector("#add-player-form");
// const roster = document.querySelector("#roster");

// form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const name = form.elements.playerName.value.trim();
//     if(!name) return;

//     const li = document.createElement("li");
//     li.className = "player";
//     li.textContent = name; 
//     roster.append(li);
//     form.reset();
// })
// searchInput.addEventListener("input", () => {
//     const query = searchInput.value.trim().toLowerCase();
//     const items = roster.querySelectorAll("li.player"); 

//     for(const item of items){
//         const matches = item.textContent.toLowerCase().includes(query);
//         item.hidden = !matches; 
//     }
// });

// const toggleBtn = document.querySelector("#toggle-roster");
// const roster = document.querySelector("#roster");

// toggleBtn.addEventListener("click", () => {
//     const isHidden = !roster.hidden;
//     roster.hidden = isHidden;
//     toggleBtn.setAttribute("aria-expanded", String(!isHidden)); 
//     toggleBtn.textContent = isHidden ? "Show Roster" : "Hide Roster";
// });

const myBtn = document.getElementById("myButton");
const myPic = document.getElementById("myPic");

myBtn.addEventListener("click", event => {
   if ( myPic.style.visibility === "hidden"){
        myPic.style.visibility = "visible";
        myBtn.textContent = "Hide";
   }
   else{ 
    myPic.style.visibility = "hidden";
    myBtn.textContent = "Show";
   }
    
});