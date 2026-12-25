import { expect, test } from "@playwright/test";

test.describe("un visiteur francophone", () => {
  test.use({ locale: "fr-CA" });

  test("arrive sur la version française et peut passer en anglais", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/fr");
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");

    await page.getByRole("link", { name: "Switch to English" }).click();
    await expect(page).toHaveURL("/en");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Read the Quran, one letter at a time.",
    );
  });
});

test.describe("un visiteur anglophone", () => {
  test.use({ locale: "en-CA" });

  test("arrive sur la version anglaise", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/en");
  });
});

test("une langue inconnue donne une page introuvable", async ({ page }) => {
  const response = await page.goto("/fr/nulle-part");
  expect(response?.status()).toBe(404);
});
