const{test, expect} =require('@playwright/test');
test('Assertions', async ({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    const nameplacHolderText = await page.getByPlaceholder('Enter your name');
    const name = await page.locator("//*[@placeholder='Enter your name']")
    // // nameplacHolderText = nameplacHolderText.textContent();
    await nameplacHolderText.fill("Nehru");
    await nameplacHolderText.clear();
    await name.fill("Singh");
    await expect(name).toHaveValue("Singh");
})