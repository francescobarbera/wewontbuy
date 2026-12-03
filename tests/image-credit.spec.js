import { expect, test } from "@playwright/test";
import { SUPPORTED_LOCALES, translations } from "../src/i18n.js";

const STABILITY_ATTRIBUTION = "Powered by Stability AI";

test("credits the product image model in the page footer", async ({ page }) => {
  await page.goto("/");

  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText(`Product images generated with SDXL-Turbo. ${STABILITY_ATTRIBUTION}.`);
  await expect(footer.getByRole("link", { name: "How to stop impulse shopping" })).toHaveAttribute(
    "href",
    "/how-to-stop-impulse-shopping/",
  );
});

test("keeps the Stability AI attribution verbatim in every locale", () => {
  for (const locale of SUPPORTED_LOCALES) {
    expect(translations[locale].footer.credits, locale).toContain(STABILITY_ATTRIBUTION);
  }
});
