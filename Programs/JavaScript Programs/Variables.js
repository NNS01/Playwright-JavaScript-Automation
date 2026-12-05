// JavaScript Program to take input from user and display it    
const readline = require('readline');

const rl = readline.createInterface({input: process.stdin, output: process.stdout});
rl.question("Enter Your Name: ", function(userName)
{
    rl.question("Enter Your Age: ", function(userAge)
    {
        rl.question("Enter Your Country: ", function(userCountry)
        {
console.log("  ----- Variables in JavaScript: -----");
let name = userName;   // we can change the value of a variable declared with let
var age = userAge;        // we can change the value of a variable declared with var
const country = userCountry;  // we cannot change the value of a variable declared with const
 let city;  // we can declare a variable without assigning a value to it
 let city1 = "New Delhi";  // we can assign a value to a variable after declaring it
 let city2 = null;  // we can declare a variable without assigning a value to it
 
console.log("Name: " + name);
console.log("Age: " + age);
console.log("Country: " + country);
console.log("City: " + city);  // undefined
console.log("City1: " + city1);  // New Delhi
console.log("City2: " + city2);  // null
    rl.close();
        });
    });
})

// Variables in JavaScript are used to store data values. In JavaScript, we use the var, let, and const keywords to declare variables.