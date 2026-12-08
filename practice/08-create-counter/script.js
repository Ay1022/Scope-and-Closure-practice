// Task 8: createCounter (Medium)
// Write a function that returns an object with three functions.
//
// - createCounter(start) returns an object with increment(), decrement() and getValue().
// - The value is a variable inside createCounter, not a property of the object.
// - Create a counter that starts at 5, call increment() twice and decrement() once, then log getValue().
// - Create a second counter that starts at 0 and log its getValue().
//
// Expected result:
// 6
// 0
function createCounter(start){
    let value = start;
    return {
        increment:()=>value++,
        decrement:()=>value--,
        getValue:()=> value
    }
}

const counter = createCounter(5);
const counter1 = createCounter(0);
counter.increment()
counter.increment()
counter.decrement()
console.log((counter.getValue()))
console.log((counter1.getValue()))

