import { randomUUID } from "node:crypto";
import { test } from "../fixtures/test";
import { SubscriptionSection } from "../pages/components/SubscriptionSection";

test("Verify-subscription-in-home-page", async ({ page, homePage }) => {
  const subscription = new SubscriptionSection(page);
  const email = `playwright-subscription-${randomUUID()}@example.com`;

  await homePage.open();
  await homePage.expectVisible();

  await subscription.scrollIntoView();
  await subscription.expectVisible();
  await subscription.subscribe(email);
  await subscription.expectSubscriptionSucceeded();
});
