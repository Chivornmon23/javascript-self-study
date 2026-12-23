// Synchronous = Executes line by line consecutively in a sequential number code that waits for an operation to complete.

// Asynchronous = Allows multiple operations to be performed concurrently without waiting
//              Doesn't block the execution flow and allows the program to continue
//              (I/O operations, network, requests, fetching data)
//              Handled with: Callbacks, promises, Async/Await
// function func1(callback){
//     setTimeout(() => {console.log("Task 0");
//                         callback()}, 3000);
// }
// function func2(){
//     console.log("Task 1");
//     console.log("Task 2");
//     console.log("Task 3");
// }


// func1(func2);


// how do we create promise

// const matchPromise = new Promise((resolve, reject) => {
//     const matchFinished = true;

//     if(matchFinished){
//         resolve("Barcelona won 3-2");
//     } else{
//         reject("Match data unavailable.")
//     }
// });

// // understanding .then() and .catch()
// matchPromise
//     .then((result) => {
//         console.log(result);
//     })
//     .catch((error) => {
//         console.log(error);
//     });

// // async 
// async function greet(){
//     return "Hello Limey";
// }
// console.log(greet());

// greet().then((result) => {
//     console.log(result);
// });

// //await 
// function getMatchScore(){
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Argentina 3-2 France");
//         }, 2000);
//     });
// }

// async function displayScore(){
//     console.log("Loading match score...");

//     const score = await getMatchScore();
//     console.log(score);
// }

// displayScore();

// function delay(ms){
//     return new Promise((resolve) => {
//         setTimeout(resolve, ms);
//     });
// }

// async function runSequence(){
//     console.log("1. Start");

//     await delay(500);

//     console.log("2. After 500ms");

//     return "Done";
// }

// // we can use .then() to receive its result because an async function always returns a Promise.
// runSequence().then((result) => {
//     console.log("3. Result: ", result);
// });

// // When Task 2 depends on the result of Task 1.
// // Sequential execution  (They happen one after another)
// async function loadReports(){
//     const report1 = await  fetchReport1();
//     const report2 = await fetchReport2();
// }

// // When both tasks are independent of each other.
// // Concurrent execution using Prmise.all()
// async function loadReports(){
//     const [report1, report2] = await Promise.all([
//         fetchReport1(),
//         fetchReport2()
//     ]);
// }

// async function getScore(){
//     try{
//         const score = await fetchMatchScore();

//         console.log(score);
//     }
//     catch(error){
//         console.log("Something went wrong: ", error.message);
//     }
// }

// function delay(ms){
//     return new Promise((resolve) => {
//         setTimeout(resolve, ms)
//     });
// }
// async function fetchMatchStatus(shouldFail = false){
//     await delay(3000);

//     if (!shouldFail){
//         return "FT: 3-2";
//     }
//     throw new Error("feed timeout");
// }

// async function main(){
//     try{
//         const result = await fetchMatchStatus(true);
//         console.log(result);

//     } catch(error){
//         console.log(error.message);
//     }

// }

// main();

// function delay(ms){
//     return new Promise((resolve) => {
//         setTimeout(resolve, ms);
//     });
// };
// async function fetchScore(){
//     await delay(400);
//     return "3-2";
// }

// async function fetchPossession(){
//     await delay(400); 
//     return "63%"
// }

// async function fetchMatchReport(){
//     const [score , possession] = await Promise.all([
//         fetchScore(),
//         fetchPossession()
//     ])
    
//     return `FT: ${score} | Possession: ${possession} `;
// }

// async function main(){
//     const start = Date.now();
//     try{
//         const report = await fetchMatchReport();
//         console.log(report, `${Date.now() - start}ms`);
//     } catch(error){
//         console.error("Failed: ", error.message);
//     }
// }

// main();

function delay(ms){
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

async function fetchScore(){
    await delay(400);
    return "3-2";
}

async function fetchPossession(){
    await delay(400);
    return "60%-40%";
}

async function fetchMatchReport(){
    const [score, possession] = await Promise.all([
        fetchScore(),
        fetchPossession(),
    ]);
    return `Full Time Result: ${score} | Game Possession: ${possession}`;
}

async function main(){
    const start = Date.now();

    try{
        const report = await fetchMatchReport();
        console.log(report, `| ${Date.now() - start}ms`);
    }
    catch(error){
        console.error("Failed ", error.message);
    }
}

main();