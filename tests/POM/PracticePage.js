const {test, expect}=require('@playwright/test');
exports.PracticePage =
class PracticePage{
    constructor(page){
        this.page = page;
        this.practiceTab = this.page.getByRole('navigation', {name: 'Primary'}).getByRole('link', {name: 'Practice', exact:true})
        this.FormControlPanel = "//h2[text()='Form Controls']";
        this.name = "#name";
        this.email = "#email";
        this.address = "#address";
        this.submitButton = this.page.getByTestId("btn-submit-text-inputs");
        this.submittedSuccessStatus = this.page.getByTestId("text-inputs-status");
    }

    async VerifyPracticeDefaultPanel()
    {
        await this.page.waitForTimeout(5000);
        await this.practiceTab.click();
        await this.page.waitForSelector(this.FormControlPanel);
        await expect(this.page.locator("//h2[text()='Form Controls']")).toBeVisible();
    }

    async FillTextInputs(name, email, address)
    {
        await this.page.locator(this.name).fill(name);
        await this.page.locator(this.email).fill(email);
        await this.page.locator(this.address).fill(address);
    }

    async ClickOnSubmitButton()
    {
        await this.submitButton.click();
    }

    async VerifySubmittedSuccessMessage()
    {
        await expect(this.submittedSuccessStatus).toHaveText("submitted");
        await this.page.screenshot({path: "tests/Screenshots/" +Date.now() +  "Submitted.png"});
    }
}