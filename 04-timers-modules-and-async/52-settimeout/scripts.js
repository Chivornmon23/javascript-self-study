// setTimeout() = function in JavaScript that allows you to schedule the execution of
//              a function after an amount of time (milliseconds)
//              Times are approximate (varies based on the workload of the JavaScript runtime env.)
//              setTimeout(callback, delay);

function sayHello(){
    window.alert("Hello");
}

setTimeout(sayHello, 3000)

setTimeout(() => window.alert("Hello"), 3000);

const timeoutID = setTimeout(() => window.alert("Hello"), 3000);
clearTimeout(timeoutId);