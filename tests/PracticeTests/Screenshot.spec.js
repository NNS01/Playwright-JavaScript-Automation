import {test, expect} from '@playwright/test';
test("page screenshot", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    await page.screenshot({path: "tests/Screenshots/" +Date.now() +  "Page.png"});
})

test("Full page screenshot", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    await page.screenshot({path: "tests/Screenshots/" +Date.now() +  "Full Page.png", fullPage: true});
})

test("Element screenshot", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    await page.locator("#section-text-inputs").screenshot({path: "tests/Screenshots/" +Date.now() +  "Element.png"});
})