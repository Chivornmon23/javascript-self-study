// setTimeout() = function in JavaScript that allows you to schedule the execution of
//              a function after an amount of time (milliseconds)
//              Times are approximate (varies based on the workload of the JavaScript runtime env.)
//              setTimeout(callback, delay);

// function sayHello(){
//     window.alert("Hello");
// }

// setTimeout(sayHello, 3000)

// setTimeout(() => window.alert("Hello"), 3000);

// const timeoutID = setTimeout(() => window.alert("Hello"), 3000);
// clearTimeout(timeoutId);

// const timerId = setTimeout(() => {
//     console.log("Deployment complete.");
// }, 1500);

// const timeoutID = setTimeout(() => window.alert("Hello"), 3000);
// clearTimeout(timerId);

// console.log("Start");

// const timerID = setTimeout(() => {
//     console.log("Deployment complete.");
// }, 3000);

// console.log("End");

// clearTimeout(timerID);

// function greet(name, message){
//     console.log(`Hello, ${name}! ${message}.`);
// }

// setTimeout(greet, 3000, "Limey", "I miss you");


// console.log("A");

// setTimeout(() => {
//     console.log("B");
// }, 0);

// Promise.resolve().then(() => {
//     console.log("C");
// });

// console.log("D");

// function createTimer(){
//     let message = "Hello Chivorn";

//     setTimeout(() => {
//         console.log(message);
//     }, 2000);
// }
// createTimer();

// function scheduleAlert(message, delayMs){
    
//     const timerID = setTimeout(() => {
//         console.log(`Hello! ${message}`)
//     }, delayMs);

//     return function cancel(){
//         clearTimeout(timerID);
//     };
// }

// const cancelAlert = scheduleAlert("Limey", 2000);
// cancelAlert();

function createDebouncer(delayMs){
    let timerId = null;

    return {
        run(fn){
            clearTimeout(timerId);
            
            timerId = setTimeout(() => {
                timerId = null;
                fn();
            }, delayMs);
        }, 
        cancel(){
            clearTimeout(timerId);
            timerId = null;
        },
    };
};

const searchDebounce = createDebouncer(3000);
searchDebounce.run(() => console.log("Query 1"));
searchDebounce.run(() => console.log("Query 2"));
