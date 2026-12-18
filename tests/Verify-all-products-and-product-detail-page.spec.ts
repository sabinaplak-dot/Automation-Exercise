import { test } from "../fixtures/test";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";
import { ProductsPage } from "../pages/ProductsPage";

test("Verify-all-products-and-product-detail-page", async ({ page, homePage }) => {
  const productsPage = new ProductsPage(page);
  const productDetailsPage = new ProductDetailsPage(page);

  await homePage.open();
  await homePage.expectVisible();
  await homePage.openProducts();

  await productsPage.expectVisible();
  await productsPage.expectProductListVisible();
  const productPath = await productsPage.openFirstProduct();

  await productDetailsPage.expectVisible(productPath);
  await productDetailsPage.expectProductInformationVisible();
});
