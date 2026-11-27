
let json = '{ "age": 30 }'; // incomplete data

try {

  let user = JSON.parse(json); // <-- no errors
  console.log( user.name ); // no name!

} catch (err) {
  console.log( "doesn't execute" );
}

// Here JSON.parse runs normally, but the absence of name is actually an error for us.
// To unify error handling, we’ll use the throw operator.

try {

  let user = JSON.parse(json); // <-- no errors
  
  if (!user.name) {
    throw new SyntaxError("Incomplete data: no name found");
  }

} catch (err) {
  console.log( err.name );
  console.log( err.message );
}


// let's say we have a error that needs to be fixed/thrown then we re-throw the error

try {
  blablah();
}
catch(error) {
  if ( error instanceof ReferenceError ) {
    throw error; // throwing the error so it gets attention
  };
}