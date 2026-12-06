const { Readline } = require("../../../tests/POM/Readline.js");

async function checkNumber() {
    const readline = new Readline();
    const number = await readline.ReadlineMethod("number");

    if (await number > 0) {
        console.log("The number is positive.");

    } else if (await number < 0) {
        console.log("The number is negative.");

    } else {
        console.log("The number is zero.");
    }

    console.log("---- Determine the number ----")
    switch(Math.sign(number))
    {
        case 1 :
            console.log("The number is possitive");
            break;

        case -1 :
            console.log("The number is negative");
            break;

        default:
            console.log("The number is Zero");
    }

}

checkNumber();
