

// a function can be made async using the async keyword
async function hello() {
  return "Hello"
};

// an async function always returns a promise, other values are wrapped in a promise automatically
// we can do something like this:
// hello().then( console.log );


async function fetchWeather() {

  let larkanaWeather = new Promise( (resolve, reject) => {
    setTimeout( () => {
      resolve("25 deg")
    }, 2000)
  })

  let sukkurWeather = new Promise( (resolve, reject) => {
    setTimeout( () => {
      resolve("21 deg")
    }, 5000)
  })

  // await
  // waiting for promise to be fulfilled before moving on ( pausing the script )
  console.log("Fetching Larkana weather please wait..")
  let larkanaW = await larkanaWeather;
  console.log("Fetched Larkana weather: ", larkanaW)
  console.log("Fetching Sukkur weather please wait..")
  let sukkurW = await sukkurWeather;
  console.log("Fetched Sukkur weather: ", sukkurW)

  return [larkanaWeather, sukkurWeather]
}

fetchWeather().then( (value) => {
  console.log(value)
})