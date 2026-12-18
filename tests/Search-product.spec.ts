import { test } from "../fixtures/test";
import { ProductsPage } from "../pages/ProductsPage";

test("Search-product", async ({ page, homePage }) => {
  const productsPage = new ProductsPage(page);
  const searchTerm = "Blue Top";

  await homePage.open();
  await homePage.expectVisible();
  await homePage.openProducts();
  await productsPage.expectVisible();

  await productsPage.searchFor(searchTerm);
  await productsPage.expectSearchResultsVisible(searchTerm);
});
