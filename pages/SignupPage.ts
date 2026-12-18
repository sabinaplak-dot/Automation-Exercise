import { expect, type Page } from "@playwright/test";

export class SignupPage {
  constructor(private readonly page: Page) {}

  async expectLoginFormVisible(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Login to your account", exact: true })).toBeVisible();
  }

  async expectSignupFormVisible(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "New User Signup!", exact: true })).toBeVisible();
  }

  async expectLoginErrorVisible(): Promise<void> {
    await expect(this.page.getByText("Your email or password is incorrect!", { exact: true })).toBeVisible();
  }

  async expectSignupErrorVisible(): Promise<void> {
    await expect(this.page.getByText("Email Address already exist!", { exact: true })).toBeVisible();
  }

  async expectLoginPageVisible(): Promise<void> {
    await expect(this.page).toHaveURL("/login");
    await this.expectLoginFormVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.page.getByTestId("login-email").fill(email);
    await this.page.getByTestId("login-password").fill(password);
    await this.page.getByRole("button", { name: "Login", exact: true }).click();
  }

  async startRegistration(name: string, email: string): Promise<void> {
    await this.page.getByTestId("signup-name").fill(name);
    await this.page.getByTestId("signup-email").fill(email);
    await this.page.getByRole("button", { name: "Signup", exact: true }).click();
  }
}
