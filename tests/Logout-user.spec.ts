import { test } from "../fixtures/test";

test("Logout User", async ({ signupPage, homePage, registeredUser }) => {
  await signupPage.expectLoginFormVisible();
  await signupPage.login(registeredUser.email, registeredUser.details.password);
  await homePage.expectLoggedInAs(registeredUser.name);

  await homePage.logout();
  await signupPage.expectLoginPageVisible();
});
