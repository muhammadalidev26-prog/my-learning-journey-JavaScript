
let newPromise = new Promise( function(resolve, reject) {
  // execuetor (the producing code)
});

// The function passed to new Promise is called the executor. When new Promise is created, the executor runs automatically. It contains the producing code which should eventually produce the result.

/**
When the executor obtains the result, be it soon or late, doesn’t matter, it should call one of these callbacks:

  resolve(value) — if the job is finished successfully, with result value.
  reject(error) — if an error has occurred, error is the error object.

  So to summarize: the executor runs automatically and attempts to perform a job. When it is finished with the attempt, it calls resolve if it was successful or reject if there was an error.

  The promise object returned by the new Promise constructor has these internal properties:

    state — initially "pending", then changes to either "fulfilled" when resolve is called or "rejected" when reject is called.
    result — initially undefined, then changes to value when resolve(value) is called or error when reject(error) is called.

 */

let promise = new Promise( function(resolve, reject) {

  setTimeout( () => {
    resolve("done!");
  }, 1000)
})

// failed promise
let promise02 = new Promise( function(resolve, reject) {
  setTimeout( () => {
    reject( new Error("Failed Request"))
  }, 2000)
})

// A Promise object serves as a link between the executor (the “producing code” or “singer”) and the consuming functions (the “fans”), which will receive the result or error. Consuming functions can be registered (subscribed) using the methods .then and .catch.

promise.then(
  function(result) {
    console.log("promise resolved, result: ", result)
  },
  function(error) {
    console.log(error.name) // wouldn't log
  }
)

// if we are only interested in successful completions, then we can provide only one function
promise.then(console.log) // would log 'done!'

// if we are only intersted in errors, then we can use promise.catch(errorHandlingFunction)
promise02.catch(logErrorDetails) // would run logErrorDetails function for error

function logErrorDetails(error) {
  console.log( "name", error.name )
  console.log( "details", error.stack )
}

// finally 
// it runs once promise is settled ( either resolved or rejected ) it doesn't know if a promise was resolved or rejected, it is used for cleanup/generic tasks

promise.finally( () => console.log("promise settled!"))


