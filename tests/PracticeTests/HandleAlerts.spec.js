const {test, expect} = require('@playwright/test');

test.skip('Alert With OK button', async ({page})=>{
 await page.goto('https://testautomationpractice.blogspot.com/')

 // dialog window handler
 page.on('dialog', async dia=>{  // dia is a variable og 'dialog key word'
    expect(dia.type()).toContain('alert');
    expect(dia.message()).toContain("I am an alert box");
    await dia.accept();
 })

 await page.click("//*[@id='alertBtn']");
})

test.skip('Confirmation Alert with Ok, Cancel button', async ({page})=>{
 await page.goto('https://testautomationpractice.blogspot.com/')
page.on('dialog', async dia=>{
    expect(dia.type()).toContain('confirm');
    expect(dia.message()).toContain('Press a button!');
    await  dia.accept();
})

await page.locator('#confirmBtn').click();
await page.waitForTimeout(5000);
})

test('Prompt alert with input Text box', async ({page})=>{
 await page.goto('https://testautomationpractice.blogspot.com/')

 page.on('dialog', async dia=>{
    expect(dia.type()).toContain("prompt");
    expect(dia.message()).toContain("Please enter your name:");
    expect(dia.defaultValue()).toContain('Harry Potter');
    await dia.accept('Nehru');
 })

 await page.locator("//*[@id='promptBtn']").click();
})