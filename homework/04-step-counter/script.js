// Task 4: stepCounter (Medium)
// Write a counter that grows by a chosen step.
//
// - makeStepCounter(step) returns a function.
// - Every call adds step to the number and returns it. The number starts at 0.
// - Create byFive with 5 and byTwo with 2.
// - Log byFive(), byFive(), byTwo(), byFive() in this order.
//
// Expected result:
// 5
// 10
// 2
// 15

// your code
function makeStepCounter(step){
    let counter = 0;
    return  ()=>{
        return counter += step;
    }  
}
const byFive = makeStepCounter((5))
console.log(byFive())
console.log(byFive())
const bytwo = makeStepCounter(2)
console.log(bytwo())
console.log(byFive())