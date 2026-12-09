const { Readline } = require("../../../tests/POM/Readline");

async function GetNumberFromUser() {
  let input = await new Readline().ReadlineMethod("number");
  let number = Number(input); // Ensure input is treated as a number
  console.log("Entered number:", number);

  if (number <= 0 || isNaN(number)) {
    console.assert(false, "Please enter a valid positive number.");
    return;
  }

  let f1 = 0;
  let f2 = 1;
  let result = [];

  for (let i = 1; i <= number; i++) {
    result.push(f1); // Add current number to the list
    let f3 = f1 + f2;
    f1 = f2;
    f2 = f3;
  }

  // Join all numbers with a space and print on a single line
  console.log(result.join(" "));
}

GetNumberFromUser();
