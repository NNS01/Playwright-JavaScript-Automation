const{test, expect} =require('@playwright/test');

test('Keyword Actions', async ({page}) =>{

    await page.goto("https://www.playwrightautomation.com/practice.html");
    const departmentSelector = await page.getByTestId("keyboard-department-selector");
    await departmentSelector.scrollIntoViewIfNeeded();
    await departmentSelector.click();
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")

    const selectdepartment = await page.locator('#keyboard-selected-department');
    console.log('Selected Department', await selectdepartment.textContent())
    await expect(selectdepartment).toHaveText("Automation");
    const checked = await page.getByTestId("keyboard-progress-department");
    if(expect(await checked).toHaveText("☑"))
    {
        console.log("Department is checkbox is checked")
    }
    else{
        console.assert(false, "Department is checkbox is not checked")
    }

    const playwrightText = await page.locator("//*[@class='font-mono font-semibold text-slate-700' and text()='PLAYWRIGHT']").textContent();
    await page.locator("#keyboard-secret-input").type(playwrightText);
    await expect(await page.locator("#keyboard-secret-input")).toHaveValue(playwrightText)
    console.log("--- Typed Text ---", await page.locator("#keyboard-secret-input").inputValue());
    await expect(await page.locator("#keyboard-secret-status")).toBeVisible();
    console.log("Successfully Typed Text success message,", await page.locator("#keyboard-secret-status").textContent() );
    const secretKey = await page.locator("#keyboard-progress-secret");
   if(expect(await secretKey).toHaveText("☑"))
    {
        console.log("Secret Key Typed is checkbox is checked")
    }
    else{
        console.assert(false, "Secret Key Typed is checkbox is notchecked")
    }

    // one away
    const sourceText = await page.locator("#keyboard-copy-source").inputValue();
    console.log("source text - ", sourceText)

    const destTextBox = await page.locator("#keyboard-copy-destination");
    await destTextBox.fill(sourceText);

    await expect(destTextBox).toHaveValue(sourceText);
    // another way
    const soureElement =  await page.locator("#keyboard-copy-source");
    await destTextBox.clear();
    await soureElement.focus();
    await soureElement.press("Control+A")
    await soureElement.press("Control+C")
    await destTextBox.focus()
    await destTextBox.press("Control+V")
    const textCopy = await page.locator("#keyboard-progress-copy");
    await expect(await textCopy).toHaveText("☑")
    await console.log("With Keyboard - Control + A, Control + C, Control + V working as expected");
})

