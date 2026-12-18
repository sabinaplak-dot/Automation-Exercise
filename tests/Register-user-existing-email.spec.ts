import { test } from "../fixtures/test";

test("Register User with existing email", async ({ signupPage, registeredUser }) => {
  await signupPage.expectSignupFormVisible();
  await signupPage.startRegistration(registeredUser.name, registeredUser.email);
  await signupPage.expectSignupErrorVisible();
});
