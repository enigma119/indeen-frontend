import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { unzipSync } from "fflate";

// Chrome fournit un faux micro qui émet des bips.
test.use({
  permissions: ["microphone"],
  launchOptions: {
    args: [
      "--use-fake-device-for-media-stream",
      "--use-fake-ui-for-media-stream",
    ],
  },
});

test("le maître enregistre une lettre et la télécharge", async ({ page }) => {
  await page.goto("/fr/record");
  await page.getByRole("button", { name: "Enregistrer Bâ" }).click();
  const stop = page.getByRole("button", { name: "Arrêter Bâ" });
  await expect(stop).toBeVisible();
  await page.waitForTimeout(1200);
  await stop.click();
  await expect(page.getByRole("button", { name: "Écouter Bâ" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText(/^1 sur \d+$/);

  const downloading = page.waitForEvent("download");
  await page.getByRole("button", { name: "Télécharger les voix" }).click();
  const download = await downloading;
  expect(download.suggestedFilename()).toBe("voix.zip");
  const files = unzipSync(readFileSync(await download.path()));
  expect(Object.keys(files)).toEqual(["ba.webm"]);
  expect(files["ba.webm"].length).toBeGreaterThan(1000);
});

test("un micro refusé est expliqué", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = () =>
      Promise.reject(new DOMException("", "NotAllowedError"));
  });
  await page.goto("/fr/record");
  await page.getByRole("button", { name: "Enregistrer Alif" }).click();
  await expect(page.getByRole("status")).toContainText("Le micro est bloqué");
});

test("le maître enregistre aussi un mot de leçon", async ({ page }) => {
  await page.goto("/fr/record");
  await page.getByText("Les mots des leçons").click();
  await page
    .getByRole("button", { name: "Enregistrer kataba", exact: true })
    .click();
  const stop = page.getByRole("button", { name: "Arrêter kataba" });
  await page.waitForTimeout(500);
  await stop.click();

  const downloading = page.waitForEvent("download");
  await page.getByRole("button", { name: "Télécharger les voix" }).click();
  const files = unzipSync(readFileSync(await (await downloading).path()));
  expect(Object.keys(files)).toEqual(["kaf-a_ta-a_ba-a.webm"]);
});
