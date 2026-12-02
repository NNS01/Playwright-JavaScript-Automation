const {test, expect} =require('@playwright/test');

test('Controls', async ({page}) =>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    const url = page.url();
    console.log("URL :" + url);
    await expect(page).toHaveURL('https://www.playwrightautomation.com/practice.html');
    const pageTitle = await page.title();
    console.log("Title :" + pageTitle)
    await expect(page).toHaveTitle('Practice Playground · Playwright Automation Practice');

    // with property
    await page.locator("id=name").fill("Nehru");

    // with CSS
    await page.locator("input[id='email']").fill("abc@gmail.com");

    // with XPath
    await page.locator("//*[@id='address']").fill("abc@gmail.com");
    await page.locator("//*[@id='btn-submit-text-inputs']").click();

    const error = await page.locator("//*[@id='address-error']").textContent();  // to get text
    console.log("Address Error :", error);
})
