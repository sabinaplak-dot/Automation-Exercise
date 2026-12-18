import { test } from "../fixtures/cartTest";

test("Remove Products From Cart", async ({ homePage, productsPage, cartPage }) => {
  await homePage.open();
  await homePage.expectVisible();

  const firstProduct = await productsPage.addProductToCart(0);
  await cartPage.continueShopping();
  const secondProduct = await productsPage.addProductToCart(1);
  await cartPage.continueShopping();
  await homePage.openCart();

  await cartPage.expectVisible();
  await cartPage.expectQuantity(firstProduct.path, 1);
  await cartPage.expectQuantity(secondProduct.path, 1);
  await cartPage.removeProduct(firstProduct.path);
  await cartPage.expectRemoved(firstProduct.path);
  await cartPage.expectQuantity(secondProduct.path, 1);
});
