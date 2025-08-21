import { expect, test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";


test("test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername("demo_selfheal");
  await loginPage.fillPassword("demo_selfheal");

  const homePage = await loginPage.clickLoginButton();
  await homePage.expectServiceTitleToBeVisible();
});