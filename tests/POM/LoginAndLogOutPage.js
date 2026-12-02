const {test, expect}=require('@playwright/test');
exports.LoginAndLogOutPage =
class LoginAndLogOutPage{

    constructor(page){
        this.page = page;
        this.loginLink = page.getByTestId("pw-header-login")
        this.userNameNameById = "#username"
        this.passwordById = "#password";
        this.loginBtn = this.page.getByTestId("login-submit-button");
        this.loggedInUser = "//*[text()='student']";
        this.logOut = this.page.getByRole('button', {name: "Log Out"});
    }   
    async Login(userName, password)
    {
        await this.page.goto("https://www.playwrightautomation.com/");
        await this.loginLink.click()
        await this.page.locator(this.userNameNameById).fill(userName);
        await this.page.locator(this.passwordById).fill(password);
        await this.loginBtn.click();
        await this.page.waitForSelector(this.loggedInUser);
    }

    async LogOut()
    {
        await this.page.locator(this.loggedInUser).click();
        await this.logOut.click();
        await expect(this.loginLink).toHaveText("Login");
    }
}