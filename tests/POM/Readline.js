const readline = require("node:readline/promises");
exports.Readline = class Readline
{
    constructor()
    {
    }

    async ReadlineMethod(determineValueType)
    {
        this.rl = readline.createInterface({ input: process.stdin, output: process.stdout });
        let inputString = "";
        switch(determineValueType)
        {
            case "string":
                inputString = await this.rl.question("Enter any string: ");
                console.log("You entered: " + inputString);
                break;

            case "number":
                let number = await this.rl.question("Enter a number: ");
                inputString = parseInt(number);
        }

        this.rl.close();
        return inputString;
    }
}