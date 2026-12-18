import { Buffer } from "node:buffer";
import { test } from "../fixtures/test";

test("Contact Us Form", async ({ homePage, contactUsPage }) => {
  await homePage.open();
  await homePage.expectVisible();
  await homePage.openContactUs();

  await contactUsPage.expectFormVisible();
  await contactUsPage.fillForm({
    name: "Playwright Tester",
    email: "playwright-contact@example.com",
    subject: "Contact form test",
    message: "Synthetic message for the Automation Exercise contact form scenario.",
  });

  await contactUsPage.uploadAttachment({
    name: "contact-test.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("Attachment for the Automation Exercise contact form scenario.\n"),
  });

  await contactUsPage.submitAndConfirm();
  await contactUsPage.expectSubmissionSucceeded();

  await contactUsPage.returnHome();
  await homePage.expectVisible();
});
