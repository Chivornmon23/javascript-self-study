const searchInput = document.querySelector("#search");

searchInput.addEventListener("keydown", (event) => { 
    switch(event.key){
        case "Escape": 
            searchInput.value = "";
            break; 
        case "Enter": 
            searchInput.value = "Limey";
            break;
        case "ArrowDown": 
            searchInput.value = "Pour Solimey"; 
            break;
        case "ArrowUp":
            searchInput.value = "Solimey"; 
            break
    }
});
