//closure = a function defined inside of another function, 
//      the inner function has access to the variables
//      and scope oof the outer function.
//      Allow for private variables and state maintenance 
//      used frequently in JS frameworks: React, Vue, Angula

function outer(){
    let message = "hello";

    function inner(){
        console.log(message)
    }
    inner();
}
outer();