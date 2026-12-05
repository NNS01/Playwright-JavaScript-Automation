// Hooks - beforeEach, afterEach, beforeAll, afterAll
const{test, expect} =require('@playwright/test');
let page;

test.beforeAll(async ({browser}) => {
    page = await browser.newPage();
    await page.goto("https://www.playwrightautomation.com/");

    await page.getByTestId("pw-header-login").click();
    await page.waitForSelector("//*[@data-testid='login-credential-username']");
    const userName = await page.getByTestId("login-credential-username").textContent();
    const password = await page.getByTestId("login-credential-password").textContent();

    await page.locator("#username").fill(userName);
    await page.locator("#password").fill(password);
    await page.getByRole('button', {name: 'Login', exact:true}).click() // tag, {name: 'Visible text for the element'}
    await page.waitForSelector("//*[text()='student']");
    await page.waitForTimeout(2000);
});

test("Home Page", async()=>{
    const practiceTab = await page.getByRole('navigation', {name: 'Primary'}).getByRole('link', {name: 'Practice', exact:true})
    await practiceTab.click();
    await page.waitForSelector("//h2[text()='Form Controls']");
    await expect(page.locator("//h2[text()='Form Controls']")).toBeVisible();
})

test("Fill Inputboxes", async()=>{
        const practiceTab = await page.getByRole('navigation', {name: 'Primary'}).getByRole('link', {name: 'Practice', exact:true})
    await practiceTab.click();
    await page.waitForSelector("//h2[text()='Form Controls']");
    await page.getByRole('textbox', {name: 'Name'}).fill("sd");
    await page.getByRole('textbox', {name: 'Email'}).fill("sd@gmail.com");
    await page.getByRole('textbox', {name: 'Address'}).fill("ABC 123");
    await page.getByRole('button', {name:'Submit'}).click();
    await expect(page.locator('#form-text-inputs').getByRole('status')).toContainText('submitted');
})

test.afterAll(async ()=>{
    // // await page.getByRole('button', {Name: 'student', exact: true}).click();
    // // await page.getByRole('button', {Name: 'Log Out'}).click();
      await page.getByRole('button', { name: 'student' }).click();
      await page.getByRole('button', { name: 'Log Out' }).click();
    await page.waitForSelector("//*[@data-testid='pw-header-login']");
})