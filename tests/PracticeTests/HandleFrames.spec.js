const {test, expect} = require('@playwright/test');

test('Frames', async ({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames')

    const allframes = await page.frames();
    console.log('All frames', allframes.length)

    const frame1 = await page.frameLocator("frame[src='frame_1.html']");   // we can use Frame object also By Name, URL of Frames
    console.log('frame1 : ', frame1.length)
    await page.waitForTimeout(5000);
    await frame1.locator("[name='mytext1']").fill("nehru");
    await page.waitForTimeout(5000);
})