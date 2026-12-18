import { expect, type Locator, type Page } from "@playwright/test";

export class HomePage {
  private readonly header: Locator;
  private readonly logo: Locator;
  private readonly consentButton: Locator;

  constructor(private readonly page: Page) {
    this.header = page.getByRole("banner");
    this.logo = this.header.getByAltText("Website for automation practice", { exact: true });
    this.consentButton = page.getByRole("button", { name: "Consent", exact: true });
  }

  async open(): Promise<void> {
    await this.page.addLocatorHandler(this.consentButton, async (button) => {
      await button.click();
    });
    await this.page.goto("/", { waitUntil: "domcontentloaded" });
  }

  async expectVisible(): Promise<void> {
    await expect(this.page).toHaveURL("/");
    await expect(this.logo).toBeVisible();
  }

  async openTestCases(): Promise<void> {
    await this.header.getByRole("link", { name: /Test Cases$/ }).click();
  }

  async openSignup(): Promise<void> {
    await this.header.getByRole("link", { name: "Signup / Login" }).click();
  }

  async openContactUs(): Promise<void> {
    await this.header.getByRole("link", { name: /Contact us/i }).click();
    await this.page.waitForURL("/contact_us", { waitUntil: "domcontentloaded" });
  }

  async expectLoggedInAs(name: string): Promise<void> {
    await expect(this.header.getByText("Logged in as")).toHaveText(`Logged in as ${name}`);
  }

  async openProducts(): Promise<void> {
    await this.header.getByRole("link", { name: /Products$/ }).click();
  }

  async logout(): Promise<void> {
    await this.header.getByRole("link", { name: "Logout" }).click();
  }

  async deleteAccount(): Promise<void> {
    await this.header.getByRole("link", { name: "Delete Account" }).click();
  }

  async openCart(): Promise<void> {
    await this.header.getByRole("link", { name: /Cart$/ }).click();
  }
}
