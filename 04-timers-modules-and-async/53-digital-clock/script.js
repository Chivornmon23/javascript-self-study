// function formatTime(date = new Date()){
//     const hours = String(date.getHours()).padStart(2, "0");
//     const minutes = String(date.getMinutes()).padStart(2, "0");
//     const seconds = String(date.getSeconds()).padStart(2, "0");

//     return `${hours}:${minutes}:${seconds}`;
// }

// function startDigitalClock(onTick){
//     onTick(formatTime()); // Immediate first paint-no 1s blank delay
//     const intervalId = setInterval(() => {
//         onTick(formatTime());
//     }, 1000);
//     return function stop(){
//         clearInterval(intervalId);
//     };
// }

// console.log(formatTime());
// console.log(startDigitalClock())

// function formatTime(date = new Date()){
//     const hours = String(date.getHours()).padStart(2, "0");
//     const minutes = String(date.getMinutes()).padStart(2, "0");
//     const seconds = String(date.getSeconds()).padStart(2, "0");

//     return `${hours}:${minutes}:${seconds}`;
// }
// console.log(formatTime())

let seconds = 0;

const timerId = setInterval(() => {
    seconds++;
    console.log(seconds);

    if (seconds === 5){
        clearInterval(timerId);
        console.log("Timer Stopped!")
    }
}, 1000); 

