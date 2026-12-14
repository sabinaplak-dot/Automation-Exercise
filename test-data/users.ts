import { randomUUID } from "node:crypto";
import type { AccountDetails } from "../pages/AccountPage";

export type TestUser = {
  name: string;
  email: string;
  details: AccountDetails;
};

export function createTestUser(): TestUser {
  return {
    name: "Playwright Tester",
    email: `playwright-${randomUUID()}@example.com`,
    details: {
      title: "Mrs",
      password: `Test!${randomUUID()}`,
      day: "28",
      month: "2",
      year: "2002",
      newsletter: true,
      specialOffers: true,
      firstName: "Playwright",
      lastName: "Tester",
      company: "Example Company",
      address: "100 Example Avenue",
      address2: "Suite 2",
      country: "United States",
      state: "California",
      city: "Los Angeles",
      zipcode: "90001",
      mobileNumber: "2025550145",
    },
  };
}
