const readline = require("readline");

let count =0;
const rl = readline.createInterface({input: process.stdin, output: process.stdout})
rl.question("Enter any number which should be greate than one - ", function(number)
{
    for(let i = 1 ; i <= number; i ++)
    {
        if(number % i === 0)
        {
            count ++;
            console.log("Count Vlaue - ", count);
        }
    }

    if(count === 2)
    {
        console.log(number, " is a prime number");
    }
    else
    {
        console.log(number, " is not a prime number");
    }

    rl.close();
});
