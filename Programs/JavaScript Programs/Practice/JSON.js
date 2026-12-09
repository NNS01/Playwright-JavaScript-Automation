// JSON - JavaScript Object Notation - text commonly used for API requests, API responses, and test data files.
// JSON keys and values use double quotes, and JSON cannot contain comments or functions.

const path = require("path");
 const loginData = require(path.join(process.cwd(), "Programs/JavaScript Programs/Practice/TestData/TestData.json"))


const objectData = {
    userName: "Nehru",
     Role: "QA Automation"
}

console.log(objectData.Role);
console.log(JSON.stringify(objectData));  //converting Object to JSON
console.log(JSON.parse(JSON.stringify(objectData))) // converting JSON to Object

console.log(loginData.LoginCredentials.User)
console.log(loginData.LoginCredentials.Password)
