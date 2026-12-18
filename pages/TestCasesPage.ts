import { expect, type Page } from "@playwright/test";

export class TestCasesPage {
  constructor(private readonly page: Page) {}

  async expectVisible(): Promise<void> {
    await expect(this.page).toHaveURL("/test_cases");
    await expect(
      this.page.getByRole("heading", { name: "Test Cases", exact: true }),
    ).toBeVisible();
  }
}
