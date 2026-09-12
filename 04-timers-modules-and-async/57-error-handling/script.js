// Error = An object that is created to represent a problem that occurs 
//          Occur often with user input or establishing a connection

console.log("Hello");
console.log("You have reached the end!")

try{
    console.log(x);
    // Network errors
    // promise rejection
    // security errors
}
catch(error){
    console.error(error);
}
finally{
    // close files
    // close connections
    // release resources
    console.log("This always executes")
}
try{
    const dividend = Number(window.prompt("Enter a dividend: "));
    const divisor = Number(window.prompt("Enter a divisor: "));

    if(divisor == 0){
        throw new Error("You cannot divide by zero!")
    }
    if(isNaN(dividend) || isNaN(divisor)){
        throw new Error("values must be a number")
    }; 
    const result = dividend/divisor;
    console.log(result)
}
catch(error){
    console.error()
}



