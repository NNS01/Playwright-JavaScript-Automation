// function is reused block of code, It can accept input(parameters) and return output (return value). It is used to perform a specific task.
//function declaration

const readline = require("node:readline/promises");

const rl = readline.createInterface({input: process.stdin, output: process.stdout});

console.log(" ---- Function Declaration");
function MethodNameOrFunctionName(parameter1, parameter2)
{
  console.log("This is a function declaration with parameters: " + parameter1 + " and " + parameter2);
  return parameter1 + parameter2;
}

async function mainMethod()
{
let userInput1 = await rl.question("Enter Anything - 1: ");
let userInput2 = await rl.question("Enter Anything - 2: ");
const result = MethodNameOrFunctionName(userInput1, userInput2);
console.log("Result: " + result);

userInput1 = await rl.question("Enter Anything - 1: ");
userInput2 = await rl.question("Enter Anything - 2: ");

const result2 = MethodNameOrFunctionName(userInput1, userInput2);
console.log("Result: " + result2);

const multiply = await function (a, b) {
    return a * b;
};

console.log("Multiply: " + multiply(4, 5)); // 20

const divide = (a, b) => {
    return a / b;
};

console.log("Divide: " + divide(10, 2)); // 5

// Short arrow function with an implicit return4
const square = number => number * number;
console.log("Square: " + square(5)); // 25

await rl.close();
}



mainMethod();



