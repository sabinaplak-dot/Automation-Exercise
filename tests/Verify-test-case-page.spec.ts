import { test } from "../fixtures/test";
import { TestCasesPage } from "../pages/TestCasesPage";

test("Verify-test-case-page", async ({ page, homePage }) => {
  const testCasesPage = new TestCasesPage(page);

  await homePage.open();
  await homePage.expectVisible();
  await homePage.openTestCases();

  await testCasesPage.expectVisible();
});
