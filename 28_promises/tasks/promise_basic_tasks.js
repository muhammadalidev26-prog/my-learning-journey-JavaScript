
// What’s the output of the code below?

let promise = new Promise(function(resolve, reject) {
  resolve(1);

  setTimeout(() => resolve(2), 1000);
});

promise.then(console.log);

// it would log 1 and ignore the other resolve statement inside setTimeout


// The built-in function setTimeout uses callbacks. Create a promise-based alternative.

// The function delay(ms) should return a promise. That promise should resolve after ms milliseconds, so that we can add .then to it, like this:

function delay(ms) {
  return new Promise( resolve => setTimeout( resolve, ms ))
}

delay(3000).then(() => console.log('runs after 3 seconds'));

