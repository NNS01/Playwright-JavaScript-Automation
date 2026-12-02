const {test, expect} =require('playwright/test') // here we are importing playwrite/test module from this we can get only reuired test, expect module

test('Home Page', async ({page}) =>{
await page.goto('https://www.selenium.dev/')
 const title = page.title();
 console.log('Page title is : ', title);

 await expect(page).toHaveTitle('Selenium');

 const pageUrl = page.url();
 console.log('Page URL is : ', pageUrl);
 await expect(page).toHaveURL('https://www.selenium.dev/');

 await page.close();
})