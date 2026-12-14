import { expect, type Page } from "@playwright/test";

export type AccountDetails = {
  title: "Mr" | "Mrs";
  password: string;
  day: string;
  month: string;
  year: string;
  newsletter: boolean;
  specialOffers: boolean;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

export class AccountPage {
  constructor(private readonly page: Page) {}

  async expectAccountFormVisible(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Enter Account Information", exact: true })).toBeVisible();
  }

  async fillAccountInformation(details: AccountDetails): Promise<void> {
    await this.page.getByRole("radio", { name: `${details.title}.`, exact: true }).check();
    await this.page.getByTestId("password").fill(details.password);
    await this.page.getByTestId("days").selectOption(details.day);
    await this.page.getByTestId("months").selectOption(details.month);
    await this.page.getByTestId("years").selectOption(details.year);
    await this.page.getByRole("checkbox", { name: "Sign up for our newsletter!" }).setChecked(details.newsletter);
    await this.page.getByRole("checkbox", { name: "Receive special offers from our partners!" }).setChecked(details.specialOffers);

    await this.page.getByTestId("first_name").fill(details.firstName);
    await this.page.getByTestId("last_name").fill(details.lastName);
    await this.page.getByTestId("company").fill(details.company);
    await this.page.getByTestId("address").fill(details.address);
    await this.page.getByTestId("address2").fill(details.address2);
    await this.page.getByTestId("country").selectOption(details.country);
    await this.page.getByTestId("state").fill(details.state);
    await this.page.getByTestId("city").fill(details.city);
    await this.page.getByTestId("zipcode").fill(details.zipcode);
    await this.page.getByTestId("mobile_number").fill(details.mobileNumber);
  }

  async createAccount(): Promise<void> {
    await this.page.getByRole("button", { name: "Create Account", exact: true }).click();
  }

  async expectAccountCreated(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Account Created!", exact: true })).toBeVisible();
  }

  async expectAccountDeleted(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Account Deleted!", exact: true })).toBeVisible();
  }

  async continue(): Promise<void> {
    await this.page.getByRole("link", { name: "Continue", exact: true }).click();
  }
}
