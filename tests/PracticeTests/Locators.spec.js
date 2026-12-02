const {test, expect} =require('@playwright/test');
test('Locators', async({page})=>{
    await page.goto("https://www.demoblaze.com/");
    
    // locate with Property
    await page.locator('id=login2').click();

    // locate with CSS
    await page.locator("input[id='loginusername']").fill('Nehru');

    // locate with Xpath
    await page.locator("//*[@id='loginpassword']").fill("Password");

    await page.click("//*[@onclick='logIn()']");
    await page.close();
})