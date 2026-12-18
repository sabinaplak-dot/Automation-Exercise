import { expect, type Locator, type Page } from "@playwright/test";

export class CartPage {
  constructor(private readonly page: Page) {}

  private productRow(path: string): Locator {
    return this.page.getByRole("row").filter({
      has: this.page.locator(`a[href="${path}"]`),
    });
  }

  async continueShopping(): Promise<void> {
    await this.page.getByRole("button", { name: "Continue Shopping" }).click();
    await expect(this.page.getByText("View Cart", { exact: true })).toBeHidden();
  }

  async viewCart(): Promise<void> {
    await this.page.getByRole("link", { name: "View Cart", exact: true }).click();
  }

  async expectVisible(): Promise<void> {
    await expect(this.page).toHaveURL("/view_cart");
    await expect(this.page.getByRole("table")).toBeVisible();
  }

  async expectQuantity(path: string, quantity: number): Promise<void> {
    await expect(this.productRow(path).getByRole("button")).toHaveText(String(quantity));
  }

  async expectSingleUnit(product: { path: string; price: string }): Promise<void> {
    const row = this.productRow(product.path);
    await this.expectQuantity(product.path, 1);
    await expect(row.locator(".cart_price")).toHaveText(product.price);
    await expect(row.locator(".cart_total_price")).toHaveText(product.price);
  }

  async removeProduct(path: string): Promise<void> {
    await this.productRow(path).locator(".cart_quantity_delete").click();
  }

  async expectRemoved(path: string): Promise<void> {
    await expect(this.productRow(path)).toHaveCount(0);
  }
}
