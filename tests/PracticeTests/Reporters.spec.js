const{test, expect} = require('@playwright/test');

test("Reporter1", async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await expect(page).toHaveTitle("OrangeHRM");
})

test("Reporters2", async({page})=>{

    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})

test("Reporters3", async({page})=>{

    await page.goto("https://www.flipkart.com/");
    await expect(page).toHaveTitle("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!");
})