import { expect, type Locator, type Page } from "@playwright/test";

export class SubscriptionSection {
  private readonly footer: Locator;
  private readonly heading: Locator;

  constructor(page: Page) {
    this.footer = page.getByRole("contentinfo");
    this.heading = this.footer.getByRole("heading", {
      name: "Subscription",
      exact: true,
    });
  }

  async scrollIntoView(): Promise<void> {
    await this.heading.scrollIntoViewIfNeeded();
  }

  async expectVisible(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async subscribe(email: string): Promise<void> {
    await this.footer.getByPlaceholder("Your email address", { exact: true }).fill(email);
    await this.footer.getByRole("button").click();
  }

  async expectSubscriptionSucceeded(): Promise<void> {
    await expect(
      this.footer.getByText("You have been successfully subscribed!", { exact: true }),
    ).toBeVisible();
  }
}
