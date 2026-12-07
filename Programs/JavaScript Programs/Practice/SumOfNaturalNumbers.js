const { Readline } = require("../../../tests/POM/Readline");

// natural numbers starts from 1, here we need to add each numbers to next number
// Math formula n * ( n + 1) / 2
function SumOfNaturalNumbers(number)
{
    let sum= 0;
    for(let i= 1; i<=number; i++)
    {
      sum = sum + i;
    }

    console.log("Sum of Natural Number of " + number + " is " + sum);
    console.log("using Math formula ",  number * (number +1) / 2);
}

SumOfNaturalNumbers(5);