const readline = require("node:readline/promises");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

async function Method(){
let number = await rl.question("Enter a number: ");
    number = parseInt(number);
    if(number % 2 === 0)
    {
        console.log("The number is even.");
    }
    else
    {
        console.log("The number is odd.");
    }
    
    //ternary operator
let result = (number % 2 === 0) ? "The number is even." : "The number is odd.";
console.log(result);
        rl.close();
}

Method();


