let number = 20;
let number2 = 30;
console.log("Sum of " + number + " and " + number2 + " is: " + (number + number2));
console.log("Difference of " + number + " and " + number2 + " is: " + (number - number2));
console.log("Multiplication of " + number + " and " + number2 + " is: " + (number * number2));
console.log("Quotient of " + number + " and " + number2 + " is: " + (number / number2).toFixed(2));  // here toFixed(2) it will trim the values after 2 decimal points
console.log("Remainder of " + number + " and " + number2 + " is: " + (number % number2));

let sd = parseFloat("10.5");
let sd2 = parseFloat("20.3");

sd = parseInt("10.5");
sd2 = parseInt("20.3");

console.log("Sum of " + sd + " and " + sd2 + " is: " + (sd + sd2));