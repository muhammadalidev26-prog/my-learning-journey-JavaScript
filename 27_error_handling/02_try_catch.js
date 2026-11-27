
// let's say we recieve bad data and we don't want the script to just die if JSON.parse() fails
let json = '{ bad json }';

// so we do it in try block
try {
  let data = JSON.parse(json);
  console.log( data.name )
}
catch(error) {
  // and handle the error here
  console.log("Our apologies, the data has errors, we'll try to request it one more time");
  console.log( error.name );
  console.log( error.message );
}

// we can do much more in catch block like re-sending network request, suggest an alternative to user, send information about the error to logging facility, ... All much better than just dying

// there is also finally that always execuetes
