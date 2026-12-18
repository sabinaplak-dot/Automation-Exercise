import { expect } from "@playwright/test";
import { test } from "../fixtures/test";

test("Register User", async ({ page, signupPage, homePage, accountPage, newUser }) => {
  await signupPage.expectSignupFormVisible();
  await signupPage.startRegistration(newUser.name, newUser.email);

  await accountPage.expectAccountFormVisible();
  await accountPage.fillAccountInformation(newUser.details);
  await accountPage.createAccount();

  await accountPage.expectAccountCreated();
  await accountPage.continue();
  await homePage.expectLoggedInAs(newUser.name);

  await homePage.deleteAccount();
  await accountPage.expectAccountDeleted();
  await accountPage.continue();

  await homePage.expectVisible();
  await expect(page.getByRole("link", { name: "Signup / Login" })).toBeVisible();
});
