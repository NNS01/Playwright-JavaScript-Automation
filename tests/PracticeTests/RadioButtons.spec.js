const{test, expect} =require('@playwright/test');
test("Radio Button", async ({page})=>{
await page.goto("https://www.playwrightautomation.com/practice.html");
await page.locator("id=gender-male").click();
await expect(page.locator("id=gender-male")).toBeChecked();

await page.locator("id=gender-female").check();
// or
await page.check("id=gender-female");
await expect(page.locator("id=gender-female")).toBeChecked();
})