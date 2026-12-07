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
    
    if (Number.isSafeInteger(number1) && Number.isSafeInteger(number2) && Number.isSafeInteger(number1 + number2)) {
        number1 = number1 + number2;
        number2 = number1 - number2;
        number1 = number1 - number2;
        console.log("After Swap two numbers without using 3rd variable: " + "Number 1 : " + number1 + ", Number 2: " + number2);
    } else {
        let number3 = number1;
        number1 = number2;
        number2 = number3;
        console.log("After Swap two numbers using 3rd variable: " + "Number 1 : " + number1 + ", Number 2: " + number2);
    }
}

SwapTwoNumbers();