
// the try..catch syntax, it works like this:
// first try code in try and if no error occurs the catch is ignored
// if an error occurs the try block is paused and code is catch is execueted

try {
  console.log("just some code")

  // more code here without any errors..
  
  console.log("end of try block")

} catch (err) {

  console.log("no errors in try block so catch block is ignored")

}

// Error Object
// When an error occurs, JavaScript generates an object containing the details about it. The object is then passed as an argument to catch:
// there are two main properties of error object name and message and there are also some non-standard properties. one of the most used one is stack

try {
  lll
} catch(err) {
  console.log( 'name', err.name )
  console.log( 'message', err.message )
  console.log( 'stack', err.stack )
}