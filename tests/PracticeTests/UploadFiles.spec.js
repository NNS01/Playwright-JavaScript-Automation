const { test, expect } = require('@playwright/test');

test("Single File Upload", async ({ page }) => {
  await page.goto("https://www.playwrightautomation.com/practice.html");
  const fileUploadSection = page.locator("//h3[text()='Standard File Inputs']");
  await fileUploadSection.scrollIntoViewIfNeeded();

  // In-memory PDF files so CI never fails on missing or case-sensitive local paths
  const file1 = {
    name: 'UploadPDF1.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4 dummy content 1'),
  };
  const file2 = {
    name: 'UploadPDF2.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4 dummy content 2'),
  };

  // Single File Upload
  const singleInput = page.getByTestId("upload-single");
  await singleInput.setInputFiles(file1);

  const singleStatus = page.getByTestId("upload-single-status");
  console.log("File -1 uploaded success message - ", await singleStatus.textContent());
  await expect(singleStatus).toHaveText("✓ File Uploaded Successfully");

  // Clear single file
  await singleInput.setInputFiles([]);

  // Multiple File Upload
  const multipleInput = page.getByTestId("upload-multiple");
  await multipleInput.setInputFiles([file1, file2]);

  const multipleStatus = page.getByTestId("upload-multiple-status");
  console.log("Multiple files uploaded message - ", await multipleStatus.textContent());
  await expect(page.getByTestId("upload-multiple-count")).toHaveText("2");

  // Clear multiple files and verify count resets to 0
  await multipleInput.setInputFiles([]);
  const uploadedFileCount = page.getByTestId("upload-multiple-count");
  await expect(uploadedFileCount).toHaveText("0");
});
