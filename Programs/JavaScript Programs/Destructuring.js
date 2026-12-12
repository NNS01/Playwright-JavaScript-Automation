// Destructuring
// Destructuring is a modern JavaScript features that make working with objects and arrays much faster and cleaner.
// Instead of writing repetitive code to pull values out of data or combine lists together, these three tools let you do it in a single line.

// Destructuring lets you unpack values from arrays or properties from objects into separate, standalone variables.

console.log("----Destructing Object----")

let employee = {name : "Nehru", Role: "QA Automation", Location: "Bangalore"};
let browsers = ["Chrome", "Edge", "Firefox"];


// Old way:
console.log("Old Way to get the data from Object", employee.name);
console.log("Old Way to get the data from Object", employee.Role);
console.log("Old Way to get the data from Object", employee.Location);

let{name, Role, Location} = employee;
let[chrome, Edge, Firefox] = browsers;

console.log("Destructuring from Object", name, Role, Location);
console.log("Destructuring from Array", chrome, Edge, Firefox);

