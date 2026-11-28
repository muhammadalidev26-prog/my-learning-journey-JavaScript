
// custom errors
// when we develop something, we may need our own error classes to reflect things that may go wrong in our own tasks
// our errors should support basic errors properties like name, message and stack, but they also may have properties of their own like HttpError object may have a status code containing values like 403 or 404 or 500.
// JavaScript allow us to throw any classes, so technically our error classes don't need to inherit from Error() class but if we do inherit it becomes possible to user 'obj instanceof Error' to identify error objects, so it's better to inherit from it.

// Extending Errors
// let's consider a readUser(json) function that reads a json and validates it, checks for missing properties and checks if format is correct and if something is missing it throws 'ValidationError' - our own custom class error;

// let's create ValidationError that inherits from Error
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Further Inheritance
class PropertyRequiredError extends ValidationError {
  constructor(property) {
    super("No property: " + property);
    this.name = "PropertyRequiredError";
    this.property = property;
  }
}

// Usage
function readUser(json) {
  let user = JSON.parse(json);

  if (!user.age) {
    throw new PropertyRequiredError("age");
  }
  if (!user.name) {
    throw new PropertyRequiredError("name");
  }

  return user;
}


try {
  let user = readUser('{ "age": 25 }');
  console.log(user)
} catch (err) {
  if (err instanceof ValidationError) {
    console.log( "Invalid data: " + err.message );
    console.log( err.name )
    console.log( err.property )
  } else if (err instanceof SyntaxError) { // (*)
    console.log("JSON Syntax Error: " + err.message);
  } else {
    throw err; // unknown error, rethrow it (**)
  }
}
// The try..catch block in the code above handles both our ValidationError and the built-in SyntaxError from JSON.parse.

