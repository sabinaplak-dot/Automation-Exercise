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

  async searchFor(query: string): Promise<void> {
    await this.page.getByPlaceholder("Search Product", { exact: true }).fill(query);
    await this.page.locator("#submit_search").click();
  }

  async expectSearchResultsVisible(query: string): Promise<void> {
    await expect(
      this.page.getByRole("heading", { name: "Searched Products", exact: true }),
    ).toBeVisible();

    const productNames = this.page.locator(".productinfo").getByRole("paragraph");
    await expect(productNames.first(), "At least one search result").toBeVisible();

    const resultCount = await productNames.count();
    for (let index = 0; index < resultCount; index++) {
      const productName = productNames.nth(index);
      await expect(productName).toBeVisible();
      await expect(productName).toContainText(query, { ignoreCase: true });
    }
  }

  private async productPath(link: Locator): Promise<string> {
    const productPath = await link.getAttribute("href");
    if (!productPath || !/^\/product_details\/\d+$/.test(productPath)) {
      throw new Error(`The product link has an invalid destination: ${productPath}`);
    }

    return productPath;
  }

  async openFirstProduct(): Promise<string> {
    const productPath = await this.productPath(this.firstProductLink);
    await this.firstProductLink.click();
    return productPath;
  }

  async addProductToCart(index: number): Promise<{ path: string; price: string }> {
    const card = this.page.locator(".product-image-wrapper").nth(index);
    const info = card.locator(".productinfo");
    const path = await this.productPath(card.getByRole("link", { name: /View Product$/ }));
    const price = (await info.getByRole("heading").innerText()).trim();

    const product = card.locator(".single-products");
    const addButton = product.locator(".product-overlay").getByText("Add to cart", { exact: true });

    // A consent dialog can interrupt hover. Retry only the preparation, never the add-to-cart action.
    await expect(async () => {
      await product.evaluate((element) => element.scrollIntoView({ block: "center" }));
      await product.hover();
      await addButton.click({ trial: true, timeout: 1500 });
    }).toPass({ timeout: 10000 });
    await addButton.click();
    return { path, price };
  }
}
