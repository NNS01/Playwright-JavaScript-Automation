const {test, expect} =require('@playwright/test');
test("Checkboxes", async ({page})=>{
await page.goto("https://www.playwrightautomation.com/practice.html");

await page.locator("//*[@name='days-select-all']").check();
await expect(page.locator("//*[@name='days-select-all']")).toBeChecked();

await page.locator("//*[@name='days-select-all']").uncheck();
await page.waitForTimeout(10000);
await expect(await page.locator("//*[@name='days-select-all']").isChecked()).toBeFalsy();

const daysCheckboxes = page.$$("//*[contains(@id,'day') and @type='checkbox' and not(contains(@name,'days-select-all'))]");
for(const day of daysCheckboxes)
{
    day.check();
    if(await page.locator(day).isChecked())
    {
       await page.locator(day).uncheck();
    }
}
})