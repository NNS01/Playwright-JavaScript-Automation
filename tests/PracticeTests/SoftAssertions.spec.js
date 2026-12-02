const {test, expect} =require('@playwright/test');

test('Soft_Assertions', async ({page})=>{

    await page.goto("https://www.playwrightautomation.com/practice.html");
    
    // Hard Assertions
    await expect(page).toHaveTitle("Practice Playground · Playwright Automation Practice");
    await expect(page).toHaveURL("https://www.playwrightautomation.com/practice.html");
    await expect(page.locator("//*[@id='name']")).toHaveAttribute('placeholder')
    await expect(page.locator("//*[@id='name']")).toBeVisible();
    await expect.soft(page).toHaveTitle("Practice Playground · Playwright Automation Practice");
})