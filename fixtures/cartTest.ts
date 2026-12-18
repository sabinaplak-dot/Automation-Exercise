import { test as base } from "./test";
import { CartPage } from "../pages/CartPage";
import { ProductsPage } from "../pages/ProductsPage";

export const test = base.extend<{ cartPage: CartPage; productsPage: ProductsPage }>({
  cartPage: async ({ page }, use) => {
    // Third-party ads can cover the product controls.
    await page.route("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js*", route => route.abort());
    await use(new CartPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
});
