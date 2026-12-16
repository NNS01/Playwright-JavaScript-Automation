/* Scope determines the visibility and accessibility of a variable.
There are 3 types of scope: 1. Global Scope, 2. Function Scope, 3. Block Scope */

  // ............. Scope ...............
let city = "Bengaluru"; // Global Scope (everyone can see this)

function showLocation() {
  let area = "Indiranagar"; // Function Scope (trapped inside this function)
  console.log(city); // Works! Looking out from inside the room.
  console.log(area); // Works! Inside the same room.
}

showLocation();
console.log(city);

  // Callback: A function passed as an argument into another function to be executed later.
// 1. This is our callback function
function EnterUserName(...names) {
  return names;
}

// 2. Higher-Order Function (Accepts the callback function and the names)
function HelloWorld(anyFunctionCanBeCalled, ...names) {
  // Calling the callback function here with ()!
  let userNames = anyFunctionCanBeCalled(...names); 
  
  console.log(`Hello ${userNames} to the Learning of JavaScript Language`);
}

// 3. Pass EnterUserName WITHOUT parentheses ()
HelloWorld(EnterUserName, "Nehru", "Ganesh", "Pavan");


