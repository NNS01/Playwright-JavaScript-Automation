const{test, expect} =require('@playwright/test');
const { request } = require('node:http');

var userID;

test("GET Users", async ({request}) =>{
    const response= await request.get(  "https://reqres.in/api/users?page=2");
    console.log("Responses :", await response.json());
    expect(await response.status()).toBe(200);
})

test("Create Users", async ({request}) =>{
    
    const response =await request.post("https://reqres.in/api/users",
        {
            data:
        {
            "name": "NNNS",
            "job": "TESTER"
        },
        headers:{
            "Accepts": "application/json"
        }
        }
    );

    console.log("Response : ", await response.json());
    expect(response.status()).toBe(201);
    var res =await response.json();
    userID = res.id
    console.log("Created user : ", userID);
})

test("Update Users", async ({request}) =>{
    const response = await request.put("https://reqres.in/api/users/" + userID,
        {
            data:
            {
                "name": "Ganesh",
                "job": "Developer"
            },
            headers:
            {
                "Accept":"application/json"
            }
        }
    );

    console.log("PUT Response :", await response.json());
    expect(response.status()).toBe(200);

})

test("Delete Users", async ({request}) =>{

    const response = await request.delete("https://reqres.in/api/users/" + userID);
    expect(response.status()).toBe(204)
})