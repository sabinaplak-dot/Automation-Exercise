import { expect, type Locator, type Page } from "@playwright/test";

export class ProductDetailsPage {
  private readonly information: Locator;

  constructor(private readonly page: Page) {
    this.information = page.locator(".product-information");
  }

  async expectVisible(productPath: string): Promise<void> {
    await expect(this.page).toHaveURL(productPath);
    await expect(this.information).toBeVisible();
  }

  async expectProductInformationVisible(): Promise<void> {
    const name = this.information.getByRole("heading", { level: 2 }).filter({ hasText: /\S/ });

    await expect(name, "Product name").toBeVisible();
    await expect(this.information.getByText(/^Category:\s*\S/), "Product category").toBeVisible();
    await expect(this.information.getByText(/^Rs\.\s*\d/), "Product price").toBeVisible();
    await expect(this.information.getByText(/^Availability:\s*\S/), "Product availability").toBeVisible();
    await expect(this.information.getByText(/^Condition:\s*\S/), "Product condition").toBeVisible();
    await expect(this.information.getByText(/^Brand:\s*\S/), "Product brand").toBeVisible();
  }

  async addToCart(quantity: number): Promise<void> {
    await this.information.getByRole("spinbutton").fill(String(quantity));
    await this.information.getByRole("button", { name: "Add to cart" }).click();
  }
}
