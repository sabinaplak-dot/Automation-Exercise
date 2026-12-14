import { expect, type Locator, type Page } from "@playwright/test";

export class ProductsPage {
  private readonly firstProductLink: Locator;

  constructor(private readonly page: Page) {
    this.firstProductLink = page.getByRole("link", { name: /View Product$/ }).first();
  }

  async expectVisible(): Promise<void> {
    await expect(this.page).toHaveURL("/products");
    await expect(
      this.page.getByRole("heading", { name: "All Products", exact: true }),
    ).toBeVisible();
  }

  async expectProductListVisible(): Promise<void> {
    await expect(this.firstProductLink).toBeVisible();
  }

  async openFirstProduct(): Promise<string> {
    const productPath = await this.firstProductLink.getAttribute("href");
    if (!productPath || !/^\/product_details\/\d+$/.test(productPath)) {
      throw new Error(`The first product link has an invalid destination: ${productPath}`);
    }

    await this.firstProductLink.click();
    return productPath;
  }
}
