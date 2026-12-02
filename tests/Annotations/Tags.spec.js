const{test, expect} = require('@playwright/test');

test("test1@Reg", async ()=>
{
console.log("Test1 - Regression Only");
})

test("test2@Sanity", async ()=>
{
console.log("Test2 - Sanity Only");
})

test("test3@Smoke", async ()=>
{
console.log("Test3 - Smoke Only");
})

// test("test4@Smoke@Sanity", async ()=>
// {
// console.log("Test4 - Smoke and Sanity");
// })

test("test4", {tag: "@Smoke@Sanity"}, async ()=>  // we can write like this also in for Tags
{
console.log("Test4 - Smoke and Sanity with Tag Key word");
})

//npx playwright test Tags.spec.js --grep "@Sanity" --grep-invert "@Smoke"   - here @smoke Tag steps will be excluded from execution, only Sanity tests are included