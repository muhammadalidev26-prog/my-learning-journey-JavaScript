
// 6 basic promise api methods

// promise.all([iterable])
// when you want something to happen after a number or promises are resolved

let p1 = new Promise( (resolve, reject) => {
  setTimeout( () => {
    resolve('Value 1')
  }, 1000)
})
let p2 = new Promise( (resolve, reject) => {
  setTimeout( () => {
    resolve('Value 2')
  }, 2000)
})
let p3 = new Promise( (resolve, reject) => {
  setTimeout( () => {
    resolve('Value 3')
  }, 3000)
})
let p4 = new Promise( (resolve, reject) => {
  setTimeout( () => {
    reject( new Error("Whoops!"))
  }, 4000)
})

let all_promises = Promise.all( [p1, p2, p3] ); // array containing values of all promises

all_promises.then( (value) => {
  console.log(value)
})

// promise.allSettled()
// if any of the promises in promise.all() throws any error, we get error 
// to get result of settled promises, we use promise.allSettled()
let allSettled_promises = Promise.allSettled( [p1, p4, p2]);

allSettled_promises.then( (value)=> {
  console.log(value)
})

// promise.race()
// returns the first promise to be resolved/rejected
let fastestPromise = Promise.race( [p1, p2, p3] )
fastestPromise.then( (value) => {
  console.log("fastest promise:",value)
}) // if the fastest promise throws error then it throws error

// promise.any()
// returns the value of the first promise to be resolved
let fastestResolvedPromise = Promise.any( [p2, p4]);
fastestPromise.then( (value) => {
  console.log("fastest resolved promise value:", value)
})

// promise.resolve(value)
// makes a resolved promise with given value

// promise.reject(error)
// makes a rejected promise with given error