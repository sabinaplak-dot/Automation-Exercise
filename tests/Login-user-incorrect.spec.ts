import { test } from "../fixtures/test";
import { createTestUser } from "../test-data/users";

test("Login User with incorrect email and password", async ({ signupPage }) => {
  const user = createTestUser();

  await signupPage.expectLoginFormVisible();
  await signupPage.login(user.email, user.details.password);
  await signupPage.expectLoginErrorVisible();
});
