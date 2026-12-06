const readline = require("node:readline/promises");

const rl = readline.createInterface({input: process.stdin, output: process.stdout});
let inputString = "";
async function mainMethod()
{
    inputString = await rl.question("Enter any string: ");
    console.log("You entered: " + await inputString);
    rl.close();
    
    console.log(" ---- String Methods ----");
    console.log("Length of the string: ", inputString.length);  // starts with index 1
    console.log("LowerCase:", inputString.toLowerCase());
    console.log("UpperCase: ", inputString.toUpperCase());
    console.log("Trimmed string: ", inputString.trim());
    console.log("Substring (0, 5): ", inputString.substring(0, 5));  // substring and  slice are similr for positive values { it starts from 0 and goes to 5 but does not include 5 }
    console.log("Char at index 2: ", inputString.charAt(2));
    console.log("Index of 'a': ", inputString.indexOf('a'));
    console.log("Last index of 'a': ", inputString.lastIndexOf('a'));
    console.log("Replace 'a' with 'b': ", inputString.replace('a', 'b'));
    console.log("Split by space: ", inputString.split(' '));
    console.log("Includes 'a': ", inputString.includes('a'));
    console.log("slice (0, 5): ", inputString.slice(0, 5));
    console.log("startsWith 'Hello': ", inputString.startsWith('Hello'));

    const text = "Playwright";

console.log("--- 1. Single Negative Argument (-6) ---");
// slice(-6): Counts 6 characters backward from the end -> "wright"
console.log("slice(-6):     ", text.slice(-6));      // "wright"

// substring(-6): Treats negative numbers as 0 -> substring(0) -> full string
console.log("substring(-6): ", text.substring(-6));  // "Playwright"


console.log("\n--- 2. Two Negative Arguments (-6, -2) ---");
// slice(-6, -2): Starts at -6 ('w') and stops before -2 ('h') -> "wrig"
console.log("slice(-6, -2):     ", text.slice(-6, -2));      // "wrig"

// substring(-6, -2): Turns both into 0 -> substring(0, 0) -> empty string
console.log("substring(-6, -2): ", text.substring(-6, -2));  // ""


console.log("\n--- 3. Mixed Positive and Negative (2, -2) ---");
// slice(2, -2): Starts at index 2 ('a') and stops 2 characters before the end -> "aywrig"
console.log("slice(2, -2):     ", text.slice(2, -2));      // "aywrig"

// substring(2, -2): Turns -2 into 0 -> substring(2, 0) -> swaps to substring(0, 2) -> "Pl"
console.log("substring(2, -2): ", text.substring(2, -2));  // "Pl"
}

mainMethod();

