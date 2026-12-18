import { test } from "../fixtures/cartTest";
import { ProductDetailsPage } from "../pages/ProductDetailsPage";

test("Verify Product quantity in Cart", async ({ page, homePage, productsPage, cartPage }) => {
  const productDetailsPage = new ProductDetailsPage(page);
  const quantity = 4;

  await homePage.open();
  await homePage.expectVisible();
  const productPath = await productsPage.openFirstProduct();
  await productDetailsPage.expectVisible(productPath);

  await productDetailsPage.addToCart(quantity);
  await cartPage.viewCart();
  await cartPage.expectVisible();
  await cartPage.expectQuantity(productPath, quantity);
});
