
// Let’s return to the problem mentioned in the chapter Introduction: callbacks: we have a sequence of asynchronous tasks to be performed one after another — for instance, loading scripts. How can we code it well?

// the solution is promise chaining

new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
})
  .then(function (result) {
    console.log(result); // 1
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 2
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 4
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 8
    console.log("promise chain ended..");
  });

// the idea is that the result is passed through a chain of .then() handlers
// normaly we can put .then() at the end of previous statement but that makes code grow horizontally and we don't want that so we use promise chaining

