import type { Buffer } from "node:buffer";
import { expect, type Locator, type Page } from "@playwright/test";

type ContactDetails = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactAttachment = {
  name: string;
  mimeType: string;
  buffer: Buffer;
};

export class ContactUsPage {
  private readonly content: Locator;

  constructor(private readonly page: Page) {
    this.content = page.locator("#contact-page");
  }

  async expectFormVisible(): Promise<void> {
    await expect(
      this.content.getByRole("heading", { name: "Get In Touch", exact: true }),
    ).toBeVisible();
  }

  async fillForm(details: ContactDetails): Promise<void> {
    await this.content.getByTestId("name").fill(details.name);
    await this.content.getByTestId("email").fill(details.email);
    await this.content.getByTestId("subject").fill(details.subject);
    await this.content.getByTestId("message").fill(details.message);
  }

  async uploadAttachment(attachment: ContactAttachment): Promise<void> {
    await this.content.locator('input[type="file"]').setInputFiles(attachment);
  }

  async submitAndConfirm(): Promise<void> {
    const confirmation = this.page.waitForEvent("dialog", { timeout: 5000 }).then(async (dialog) => {
      await dialog.accept();
      return dialog.type();
    });

    const [dialogType] = await Promise.all([
      confirmation,
      this.content.getByRole("button", { name: "Submit", exact: true }).click(),
    ]);

    expect(dialogType).toBe("confirm");
  }

  async expectSubmissionSucceeded(): Promise<void> {
    await expect(
      this.content.getByText("Success! Your details have been submitted successfully.", { exact: true }),
    ).toBeVisible();
  }

  async returnHome(): Promise<void> {
    await this.content.getByRole("link", { name: /Home$/ }).click();
  }
}
