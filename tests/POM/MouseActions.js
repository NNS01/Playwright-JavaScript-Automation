const{test, expect} =require('@playwright/test');
exports.MouseActions = class MouseActions
{
    constructor(page)
    {
        this.page = page;
        this.pointMe = this.page.locator("#btn-hover");
        this.hoverDRopdownOptions = this.page.locator("//*[contains(@data-testid,'hover-item-')]");
    }


    async VerifyHoveDroppdownOptions()
    {
        await this.pointMe.scrollIntoViewIfNeeded();
        await this.pointMe.hover();
        const dropdownOptions = await this.hoverDRopdownOptions.all();
        const options = [];
        for(const option of dropdownOptions)
        {
            options.push(await option.textContent());
        }

        expect(await options.length).toBe(3);
        console.log("Hover Drop down Options", options);
    }
}

