const{test, expect} =require('@playwright/test');

test("DropdownHandle", async ({page})=>{
await page.goto("https://www.playwrightautomation.com/practice.html#section-dropdowns");
// // await page.locator("//*[@id='dep-country']").click();
await page.locator("//*[@id='dep-country']").selectOption({label: 'India'});
await page.locator("//*[@id='dep-state']").selectOption({label: 'Karnataka'});
await page.locator("//*[@id='dep-city']").selectOption({label: 'Bengaluru'});  //single selection  by label

await page.waitForTimeout(5000);
await page.locator("//*[@id='dep-state']").selectOption('Kerala');
await page.locator("//*[@id='dep-city']").selectOption("Kochi");  //single selection  by Visible Text
await page.locator("//*[@id='dep-country']").selectOption({value : 'india'});  //single selection  by Visible Text

await page.locator("//*[@id='dep-state']").click();
const states = await page.$$("//*[@id='dep-state']//option");
for (const state of states) {
    console.log(await state.textContent());
}
await page.getByLabel("Clothing brands").selectOption(['Nike', 'Adidas', 'Puma']);  // multiple selections by Visible text
await page.waitForTimeout(5000);
})