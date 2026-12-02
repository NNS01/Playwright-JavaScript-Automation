const{test, expect, chromium} =require('@playwright/test');

test("Handle Pages", async ()=>{
    const browser = await chromium.launch();
    const newContext = await browser.newContext();
    const page1 = await newContext.newPage();
    const page2 = await newContext.newPage();
    console.log("All pages :", await newContext.pages())
    await page1.goto("https://www.playwrightautomation.com/");
    await expect(page1).toHaveURL("https://www.playwrightautomation.com/");
    await expect(page1).toHaveTitle("Playwright Automation Platform — Real apps, built to be automated");

    await page2.goto("https://www.flipkart.com/");
    await expect(page2).toHaveURL("https://www.flipkart.com/");
    await expect(page2).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!");
    await page1.close();
    await page2.close();
})

test("Handle Windows", async()=>{
    const browser = await chromium.launch();
    const newContext = await browser.newContext();
    const page = await newContext.newPage();
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log("Pages :", newContext.pages().length);
    const newPage = newContext.waitForEvent("page");
    await page.getByRole("link", {name: "OrangeHRM, Inc"}).click();
    const page1 = await newPage;
    await page1.waitForLoadState();
    await expect(page1).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM");
    await page1.close();
    await browser.close();

})
