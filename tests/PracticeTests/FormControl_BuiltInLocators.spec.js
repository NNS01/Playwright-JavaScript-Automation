/*
built in locators
page.getByRole - to locate elemnt by accessibility 
page.getByText
page,getByTitle
page.getByPlaceholder
page.getByLabel
page.getByAltText
page.getByTestId
*/

const {test, expect} =require('@playwright/test');
test('BuiltIn Locators', async ({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

const companyLogo = await page.getByAltText("company-branding");
await expect(companyLogo).toBeVisible()
await page.getByRole('button', {type: 'submit'} ).click();
})
