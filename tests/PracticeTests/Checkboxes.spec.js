const { test, expect } = require('@playwright/test');

test("Checkboxes", async ({ page }) => {
  await page.goto("https://www.playwrightautomation.com/practice.html");

  const selectAllCheckbox = page.locator("//*[@name='days-select-all']");
  await selectAllCheckbox.check();
  await expect(selectAllCheckbox).toBeChecked();

  await selectAllCheckbox.uncheck();
  await expect(selectAllCheckbox).not.toBeChecked();

  const daysCheckboxes = await page
    .locator("//*[contains(@id,'day') and @type='checkbox' and not(contains(@name,'days-select-all'))]")
    .all();

  for (const day of daysCheckboxes) {
    await day.check();
    await expect(day).toBeChecked();

    if (await day.isChecked()) {
      await day.uncheck();
      await expect(day).not.toBeChecked();
    }
  }
});