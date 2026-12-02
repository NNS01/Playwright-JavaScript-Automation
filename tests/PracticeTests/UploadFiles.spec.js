const{test, expect} = require('@playwright/test');
const path = require('node:path');

test("Single File Upload", async({page})=>{
    await page.goto("https://www.playwrightautomation.com/practice.html");
    await page.waitForTimeout(5000);
    const fileUploadSection = await page.locator("//h3[text()='Standard File Inputs']");
    await fileUploadSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000);
    const filePath1 = path.join(__dirname, 'UploadFiles', 'UploadPDF1.pdf');
    const filePath2 = path.join(__dirname, 'UploadFiles', 'UploadPDF2.pdf');
    console.log("file upload path - ", filePath1);
    await page.getByTestId("upload-single").setInputFiles(filePath1);
    const fileUploadSuccessMsg = await page.getByTestId("upload-single-status").textContent();
    console.log("File -1 uploaded success message - ", fileUploadSuccessMsg);
    await page.getByTestId("upload-single").setInputFiles([])

    await page.getByTestId("upload-multiple").setInputFiles([filePath1, filePath2])
    const multiplefileUploadSuccessMsg = await page.getByTestId("upload-multiple-status").textContent();
    console.log("File -1 uploaded success message - ", multiplefileUploadSuccessMsg);
    await page.getByTestId("upload-multiple").setInputFiles([])
    const uploadefileCount = await page.getByTestId("upload-multiple-count");
    await expect(uploadefileCount).toHaveText("0");
    await page.waitForTimeout(5000);
})
