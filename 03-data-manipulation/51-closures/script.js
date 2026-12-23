//closure = a function defined inside of another function, 
//      the inner function has access to the variables
//      and scope oof the outer function.
//      Allow for private variables and state maintenance 
//      used frequently in JS frameworks: React, Vue, Angula

function createCounter(start = 0){
    let count = start;

    return {
        increment(){
            count += 1; 
            return count;
        },
        value(){
            return count;
        }
    };
};
const counter = createCounter(10);
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.value());

function makeGreeter(greeting){
    return{
        sayHi(name){
            return `${greeting}, ${name}!`
        }
    }
}
const sayHello = makeGreeter("Yo"); 
console.log(sayHello.sayHi("Limey"));
console.log(sayHello.sayHi("Limey my love"))
