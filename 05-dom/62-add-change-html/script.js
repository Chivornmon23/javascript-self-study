// el.textContent = "..." -- sets plain text safety (no HTML parsing)

// el.innerHTML = "..." replaces innerHTML markup (avoid with untrusted user input)

// el.setAttribute("attr", "val") / el.getAttribute("attr") -- reads or updates attributes 

// document.createElement("tag") + parent.append(child) -- creates and inserts a new element 

// el.remove() -- removes an element from the DOM 

const active = document.querySelector("#roster .active");

console.log(active.textContent = "Limey (Crush)");

const extra = document.createElement("li");
extra.className = "player";
extra.textContent = "ChivornTheGOAT";
document.querySelector("#roster").append(extra);

const roster = document.querySelector("#roster");
const sub = document.createElement("li"); 

sub.className = "player";
sub.textContent = "Reverse";
roster.append(sub);

document.title = "Roster";
console.log(roster.children.length);