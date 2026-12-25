// Error = An object that is created to represent a problem that occurs 
//          Occur often with user input or establishing a connection

// console.log("Hello");
// console.log("You have reached the end!")

// try{
//     console.log(x);
//     // Network errors
//     // promise rejection
//     // security errors
// }
// catch(error){
//     console.error(error);
// }
// finally{
//     // close files
//     // close connections
//     // release resources
//     console.log("This always executes")
// }
// try{
//     const dividend = Number(window.prompt("Enter a dividend: "));
//     const divisor = Number(window.prompt("Enter a divisor: "));

//     if(divisor == 0){
//         throw new Error("You cannot divide by zero!")
//     }
//     if(isNaN(dividend) || isNaN(divisor)){
//         throw new Error("values must be a number")
//     }; 
//     const result = dividend/divisor;
//     console.log(result)
// }
// catch(error){
//     console.error()
// }

// class FeedError extends Error{
//     constructor(message, {code, cause} = {}){
//         super(message, {cause});
//         this.name = "FeedError";
//         this.code = code;
//     }
// }

// async function loadMatchFeed(rawJson){
//     try{
//         const data = JSON.parse(rawJson);
//         if (!data.score){
//             throw new FeedError("Missing score failed", {code: "BAD_PAYLOAD"});
//         }
//         return data;
//     } catch(error){
//         if(error instanceof SyntaxError){
//             throw new FeedError("Invalid JSON from feed", {
//                 code: "PARSE_ERROR",
//                 cause: error,
//             });
//         }
//         throw error;
//     }
// }

// try {
//     console.log("loading match data...");
//     throw new Error("Server fucking unavailable");
// } catch(error){
//     console.log("Error: ", error.message);
// } finally{
//     console.log("loading process finished.");
// }

// class ScoreboardError extends Error{
//     constructor(message){
//         super(message);
//         this.name = "ScoreboardError";
//     }
// }

// try{
//     throw new ScoreboardError("Score information is missing.");
// } catch(error){
//     if(error instanceof ScoreboardError){
//         console.log("Scoreboard error detected.")
//     }
// }

// Error handling with ascynchronous JavaScript
// async function loadMatch(){
//     try{
//         const response = await fetch("/api/matches");

//         return await response.json();
//     } catch(error){
//         console.log("Failed to load match: ", error.message);
//     }
// }

class ScoreError extends Error{
    constructor(message){
        super(message);
        this.name = "ScoreError";
    }
}

// function saveMatchScore(score){
//     try{
//         // Check whether the score is valid 
//         if (typeof score !== "number"){
//             throw new ScoreError("Score must be a number.")
//         }

//         if(score < 0){
//             throw new ScoreError("Score cannot be negative.");
//         }

//         // Save the score 
//         console.log(`Match score saved: ${score}`);
//     } catch (error){
//         console.log(`${error.name}: ${error.message}`);
//     } finally{
//         console.log("Score submission process finished.");
//     }
// }
// saveMatchScore("three")

function saveGrade(score){
    try{
        if(typeof score !== "number"){
            throw new ScoreError("Score must be a number.")
        }
        if (score < 0 || score > 100){
            throw new ScoreError("Score must be between 0-100.")
        }

        console.log(`Score saved: ${score}`);
    } catch(error){
        console.log(`${error.name}: ${error.message}`);
    } finally{
        console.log("Score submission process finished.")
    }
}

saveGrade(85);
saveGrade(-10);
saveGrade("A");