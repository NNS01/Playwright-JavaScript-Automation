const{test, expect} = require('@playwright/test');

test.skip('MouseHover', async ({page})=>{

    await page.goto('https://www.flipkart.com/');
    const login = await page.locator("//*[text()='Login']");
    // // const myprofile = await page.locator("//*[text()='My Profile']");

    //mouse hover
    await login.hover();
    // // await myprofile.hover();
    await page.waitForTimeout(5000);

    const popupvisible = await page.locator("//*[text()='✕']");
    if(await popupvisible.isVisible())
    {
        console.log("X icon visible : ", popupvisible)
    await page.waitForTimeout(5000);
      await popupvisible.click();
    await page.waitForTimeout(5000);

    }

    // // await myprofile.click();

    await page.goto("http://swisnl.github.io/jQuery-contextMenu/demo.html");
    const rightClickBtn = await page.locator("//span[text()='right click me']");
    console.log(rightClickBtn);
    await page.waitForTimeout(5000);
    await rightClickBtn.click({button: 'right'})
    await page.waitForTimeout(5000);
})

test.skip("Double Click", async ({page})=>{

    await page.goto("https://www.playwrightautomation.com/practice.html");
    await page.locator("#btn-copy").scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000);
    await page.locator("#btn-copy").dblclick();
    await expect(page.locator("#field2")).toHaveValue("Hello Automation!");
})

test('Drag & Drop', async ({page}) =>{
    await page.goto('https://www.playwrightautomation.com/practice.html');
    await page.getByTestId("drag-rome").scrollIntoViewIfNeeded()
    const romeBtn = await page.getByTestId("drag-rome");
    const italy = await page.getByTestId("drop-italy");

    // approach one
    // await romeBtn.hover();
    // await page.mouse.down();
    // await page.waitForTimeout(5000);
    // await italy.hover();
    // await page.mouse.up();
    // await page.waitForTimeout(5000);

    // approach two
    await romeBtn.dragTo(italy);
    await page.waitForTimeout(5000);

})