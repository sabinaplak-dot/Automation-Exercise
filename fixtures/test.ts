import { expect, test as base, type APIResponse } from "@playwright/test";
import { AccountPage } from "../pages/AccountPage";
import { ContactUsPage } from "../pages/ContactUsPage";
import { HomePage } from "../pages/HomePage";
import { SignupPage } from "../pages/SignupPage";
import { createTestUser, type TestUser } from "../test-data/users";

type Fixtures = {
  homePage: HomePage;
  signupPage: SignupPage;
  accountPage: AccountPage;
  contactUsPage: ContactUsPage;
  newUser: TestUser;
  registeredUser: TestUser;
};

async function accountResponseCode(response: APIResponse): Promise<number> {
  const { responseCode } = (await response.json()) as { responseCode: number };
  return responseCode;
}

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  signupPage: async ({ page, homePage }, use) => {
    await homePage.open();
    await homePage.expectVisible();
    await homePage.openSignup();
    await use(new SignupPage(page));
  },

  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },

  contactUsPage: async ({ page }, use) => {
    await use(new ContactUsPage(page));
  },

  newUser: async ({ request }, use) => {
    const user = createTestUser();

    try {
      await use(user);
    } finally {
      const response = await request.delete("/api/deleteAccount", {
        form: { email: user.email, password: user.details.password },
      });

      // The UI can already have deleted the account or never have created it.
      expect([200, 404], "Test account cleanup response").toContain(await accountResponseCode(response));
    }
  },

  registeredUser: async ({ request, newUser }, use) => {
    const { name, email, details } = newUser;
    const response = await request.post("/api/createAccount", {
      form: {
        name,
        email,
        password: details.password,
        title: details.title,
        birth_date: details.day,
        birth_month: details.month,
        birth_year: details.year,
        firstname: details.firstName,
        lastname: details.lastName,
        company: details.company,
        address1: details.address,
        address2: details.address2,
        country: details.country,
        zipcode: details.zipcode,
        state: details.state,
        city: details.city,
        mobile_number: details.mobileNumber,
      },
    });

    expect(await accountResponseCode(response), "Test account creation response").toBe(201);
    await use(newUser);
  },
});
