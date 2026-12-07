// An Armstrong number is a number equal to the sum of its digits raised to the power of the number of digits (e.g., 153 = 1³ + 5³ + 3³).

const { Readline } = require("../../../tests/POM/Readline");

// Approach 1: Using String
function armstrongUsingString(number) {
    let givenNumber = parseInt(number);
    let numStr = givenNumber.toString();
    let sumOfPowers = 0;

    for (let i = 0; i < numStr.length; i++) {
        let digit = parseInt(numStr[i]);
        sumOfPowers = sumOfPowers + Math.pow(digit, numStr.length);
    }

    if (sumOfPowers === givenNumber) {
        console.log(givenNumber + " is an Armstrong number");
    } 
    else {
        console.log(givenNumber + " is not an Armstrong number");
    }
}

// Approach 2: Using Math 
function armstrongUsingMath(number) {
    let lengthOfNumber = number.toString().length;
    let temp = number;
    let sum = 0;

    while (temp > 0) {
        let remainder = temp % 10;
        temp = Math.floor(temp / 10);
        sum = sum + Math.pow(remainder, lengthOfNumber);
    }

    if (number === sum) {
        console.log(number + " is an Armstrong number");
    } else {
        console.log(number + " is not an Armstrong number");
    }
}

// Main execution function
async function run() {
    let number = await new Readline().ReadlineMethod("number");

    if (!Number.isFinite(number)) {
        throw new Error("Please enter a finite number");
    }

    armstrongUsingString(number);
    armstrongUsingMath(number);
}

run();
