import { test } from "../fixtures/test";

test("Login User with correct email and password", async ({ signupPage, homePage, accountPage, registeredUser }) => {
  await signupPage.expectLoginFormVisible();
  await signupPage.login(registeredUser.email, registeredUser.details.password);
  await homePage.expectLoggedInAs(registeredUser.name);

  await homePage.deleteAccount();
  await accountPage.expectAccountDeleted();
});
