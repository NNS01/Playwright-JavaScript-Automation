const readline = require("node:readline/promises");

async function main() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const num = parseInt(await rl.question("Enter a number: "), 10);
    if (num % 2 === 0) {
        console.log(num + " is even.");
    } else {
        console.log(num + " is odd.");
    }

    const statusCode = parseInt(await rl.question("Enter an API statusCode: "), 10);
    if (statusCode >= 200 && statusCode < 300) {
        console.log("Success: " + statusCode);
    } else {
        console.log("Error: " + statusCode);
    }

    rl.close();

    console.log("Looping through numbers from 1 to 10:");
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }

    console.log(" ---- Looping Browser Names of  (using for Array) ----");
    const browserNames = ["Chrome", "Firefox", "Safari"];
    for (const browser of browserNames) 
        {
            console.log(browser);
        }

        console.log(" ---- Looping Browser Names (using for loop) ----");
        for (let i = 0; i < browserNames.length; i++) {
            console.log(browserNames[i]);
        }

        console.log(" ---- Looping Browser Names (using for while) ----");
        let count = 0
        while(count < browserNames.length) {
            console.log(browserNames[count]);
            count++;
        }
}

main();
