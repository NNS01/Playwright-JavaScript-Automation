// Objects are used to store the related information in key, value pair, commanly used to store the users info, like confirguration API Paylods

console.log("adding employee information to a Object")
const employee = { user: "Nehru", role: "QA Automation Tester", company: "Gainwell"};
console.log("added User ", employee.user);
console.log(employee.role);
console.log(employee.company);

console.log("updating employee information to a Object")
employee.user = "Ganesh";
console.log("updated User ", employee.user);

console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee))

let json = JSON.stringify(employee);
console.log("Object to JSON Converssion", json);

console.log("JSON To Object Converssion", JSON.parse(json));
