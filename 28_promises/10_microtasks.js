
console.log("A");
setTimeout( () => console.log("B"), 0)
Promise.resolve().then( () => console.log("C"))
console.log("D");

// Promise handling is always asynchronous, as all promise actions pass through the internal “promise jobs” queue, also called “microtask queue” (V8 term).

// So .then/catch/finally handlers are always called after the current code is finished.

// If we need to guarantee that a piece of code is executed after .then/catch/finally, we can add it into a chained .then call.