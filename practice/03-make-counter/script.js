// Task 3: makeCounter (Medium)
// Write a function that returns a counter.
//
// - makeCounter() returns a function.
// - Every call of that function returns the next number: 1, 2, 3.
// - Create one counter, call it three times and log every result.
//
// Expected result:
// 1
// 2
// 3
// your code
function makeCounter(){
    let counter =1;
    return ()=> {
       return counter++;    
    }
}
const first = makeCounter();

console.log(first());
console.log(first());
console.log(first());

