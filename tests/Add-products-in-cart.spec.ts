import { test } from "../fixtures/cartTest";

test("Add Products in Cart", async ({ homePage, productsPage, cartPage }) => {
  await homePage.open();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectVisible();

  const firstProduct = await productsPage.addProductToCart(0);
  await cartPage.continueShopping();
  const secondProduct = await productsPage.addProductToCart(1);
  await cartPage.viewCart();

  await cartPage.expectVisible();
  await cartPage.expectSingleUnit(firstProduct);
  await cartPage.expectSingleUnit(secondProduct);
});
