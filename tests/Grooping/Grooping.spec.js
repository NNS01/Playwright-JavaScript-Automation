// import {test, expect} from "@playwright/test"
const{test, expect} = require('@playwright/test');


test.describe.skip("Group 1", async()=>{
test("TEST - 1", async ({page})=>{
    console.log("TEST - 1");
})

test("TEST - 2", async ({page})=>{
    console.log("TEST - 2");
})
})

test.describe.only("Group - 2", async()=>{
test("TEST - 3", async ({page})=>{
    console.log("TEST - 3");
})

test("TEST - 4", async ({page})=>{
    console.log("TEST - 4");
})
})
