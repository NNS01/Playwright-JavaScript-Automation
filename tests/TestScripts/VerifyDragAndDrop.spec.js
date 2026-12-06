const{test, expect} =require('@playwright/test');

import { LoginAndLogOutPage } from '../POM/LoginAndLogOutPage';
import { PracticePage } from '../POM/PracticePage';
import { MouseActions } from '../POM/MouseActions';

/// allure generate allure-results -o allure-report --clean (- generate Allure report ) to Open that report 'allure serve'
test("Verify Drag And Drop", async({page}) =>
{
    const loginAndLogOutPage = new LoginAndLogOutPage(page);
    const practice = new PracticePage(page);
    await loginAndLogOutPage.Login("student", "Password123");
    await practice.VerifyPracticeDefaultPanel();
    const mouseActions = new MouseActions(page);
    await mouseActions.VerifyHoveDroppdownOptions();
})
