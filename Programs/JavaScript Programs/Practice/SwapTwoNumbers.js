const {Readline} = require("../../../tests/POM/Readline")

async function SwapTwoNumbers()
{
    const readline = new Readline();
    let number1 = await readline.ReadlineMethod("number");
    let number2 = await readline.ReadlineMethod("number");

    console.log("Before Swap two numbers : " + "Number 1 : " + number1 + ", Number 2:  " + number2);

    let number3 = number1
    number1 = number2;
    number2 = number3; 
    console.log("After Swap two numbers using 3rd variable: " + "Number 1 : " + number1 + ", Number 2: " + number2);

    number1 = await readline.ReadlineMethod("number"); // 10
    number2 = await readline.ReadlineMethod("number"); // 20 
    console.log("Before Swap two numbers : " + "Number 1 : " + number1 + ", Number 2:  " + number2);
    
    number1 = number1 + number2; // 30
    number2 = number1- number2; // 30 - 20 = 10
    number1 = number1- number2 // 30 - 10 = 20
    console.log("After Swap two numbers without using 3rd variable: " + "Number 1 : " + number1 + ", Number 2: " + number2);
}

SwapTwoNumbers();