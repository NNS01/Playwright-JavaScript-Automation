/* Spread Operator (...) is used to unpack data like strings, arrays, and objects into separate elements.
Where to use: Inside array literals [...arr], object literals {...obj}, and function calls fn(...arr). */


/* Inside Array Literals
Unpacks elements from an existing array (or string) into a brand-new array. */

let languages = ["Java", "C#", "JavaScript"];

let newLanguages = [...languages, "Python"]
console.log(newLanguages);
console.log("Spread used inside Array", ...newLanguages);

// Inside in Object Literals
let employee = {Name: "Nehru", Role: "QA Automation", Location: "Bangalore"};
console.log(employee);
employee = {...employee, Name: "Ganesh"}
console.log("Spread used inside Object", employee);


// inside Function spread
function AddNumbers(number1, number2, number3)
{
    return number1+ number2 + number3;
}

let numbers = [12, 13, 14]
let sumOfNUmbers = AddNumbers(...numbers);
console.log("Spread used inside Function", sumOfNUmbers);

let stringNames = "JavaScript";
console.log("Spread used for string", ...stringNames);