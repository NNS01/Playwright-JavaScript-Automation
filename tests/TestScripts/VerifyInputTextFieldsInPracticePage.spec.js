const{test, expect} =require('@playwright/test');
import { LoginAndLogOutPage } from '../POM/LoginAndLogOutPage';    
import { PracticePage } from '../POM/PracticePage';

test("TestPOM", async({page}) =>{

    const loginAndLogOutPage = new LoginAndLogOutPage(page);
    const practice = new PracticePage(page);
    await loginAndLogOutPage.Login("student", "Password123");
    await practice.VerifyPracticeDefaultPanel();
    await practice.FillTextInputs("Neruew", "ABC@gmail.com", "ABC 123");
    await practice.ClickOnSubmitButton();
    await practice.VerifySubmittedSuccessMessage();
})
