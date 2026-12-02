const{test, expect} =require('@playwright/test');
test('MultipleLocators', async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");

   const links = await page.$$("//a")
   console.log("--- Link Text ---")
   for(const link of links)
   {
    console.log(await link.textContent());
   }

   console.log("--- Module Headerss ---")
   const moduleLabels = await page.$$("//*[@class='pp-nav-label']");
   for(const moduleLabel of moduleLabels)
   {
console.log(await moduleLabel.textContent());
   }
})