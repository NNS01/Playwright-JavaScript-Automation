const{test, expect} =require('@playwright/test');

test("Handle Input", async ({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");

    await expect(page.locator("//*[@id='name']")).toBeVisible();
    await expect(page.locator("//*[@id='name']")).toBeVisible();
    await expect(page.locator("//*[@id='name']")).toBeEmpty();
    await expect(page.locator("//*[@id='name']")).toBeEditable();

    await page.locator("//*[@id='name']").fill("Nehru");
    await page.locator("//*[@id='email']").fill("abc@gmail.com");
    await page.getByPlaceholder("Enter your address").fill("ABC")
    await page.waitForTimeout(5000);
})