function AddNumbers(...numbers) 
{
    let total = 0;
    for (let number of numbers)
     {
        total = total + number;
    }
    console.log("using Rest Parameter Sum of Numbers :", total);
}

function Subtraction(number1, number2, ...numbers) 
{
    console.log(`using first two parameters(number1 : ${number1}, number2 : ${number2}) Subtraction`, number1 - number2);

    // Check if the rest parameter array has at least 1 item
    if (numbers.length > 0) {
        let total = 0;
        let min = Math.min(...numbers); // Use spread (...) to pass array items to Math.min

        for (let num of numbers) {
            total = total + num;
        }

        console.log("using Rest parameters Total:", total - min);
    } 
    else 
    {
        console.log("No extra numbers provided for rest parameters.");
    }
}

AddNumbers(1, 3, 4, 5);
// Output: using Rest Parameter Sum of Numbers : 13

Subtraction(10, 20);
// Output: 
// using first two parameters(number1 : 10, number2 : 20) Subtraction -10
// No extra numbers provided for rest parameters.

Subtraction(10, 20, 5, 15, 30);
// Output:
// using first two parameters(number1 : 10, number2 : 20) Subtraction -10
// using Rest parameters Total: 45  (50 total - 5 min)
