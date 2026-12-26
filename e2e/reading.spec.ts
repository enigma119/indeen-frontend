import { expect, test, type Page } from "@playwright/test";
import { signQuestions } from "../src/content/reading/lessons";
import { stages } from "../src/content/reading/stages";
import { buildReview, buildTest, type Question } from "../src/lib/reading";

/** Répond à chaque question, comme un élève qui sait déjà lire. */
async function answerAll(page: Page, questions: Question[]) {
  for (const { text, answer } of questions) {
    await questionCard(page, text)
      .getByRole("button", { name: answer.fr, exact: true })
      .click();
  }
}

const questionCard = (page: Page, text: string) =>
  page
    .getByRole("listitem")
    .filter({ has: page.getByText(text, { exact: true }) });

test("un débutant découvre les signes, puis la fatha", async ({ page }) => {
  await page.goto("/fr/reading");
  await page.getByRole("link", { name: "Apprendre", exact: true }).click();
  await page.getByRole("link", { name: "S'entraîner" }).click();
  for (const { answer } of signQuestions) {
    await page.getByRole("button", { name: answer, exact: true }).click();
    await page.getByRole("button", { name: /^(Continuer|Terminer)$/ }).click();
  }
  await page.getByRole("link", { name: "Commencer la fatha" }).click();
  await expect(
    page.getByRole("region", { name: "La fatha" }).getByRole("button"),
  ).toHaveCount(28);
  await page.getByRole("link", { name: "Commencer la leçon 1" }).click();
  await expect(page).toHaveURL("/fr/reading/fatha/1");
});

for (const { id, title, lessons } of stages) {
  for (const index of lessons.keys()) {
    const lesson = `${id}-${index + 1}`;
    test(`le test ${lesson} se fait jusqu'au bout`, async ({ page }) => {
      await page.goto(`/fr/reading/${id}/${index + 1}`);
      await page.getByRole("link", { name: "Me tester" }).click();
      await answerAll(page, buildTest(lesson));
      await answerAll(page, buildReview(lesson, []));
      await expect(page.getByText(/du premier coup\. Bravo/)).toBeVisible();

      await page.goto("/fr/reading");
      await expect(
        page
          .getByRole("region", { name: title.fr })
          .getByRole("link", { name: `Leçon ${index + 1} ` })
          .getByRole("img", { name: "Leçon terminée" }),
      ).toBeVisible();
    });
  }
}

test("la fatha mène à la kasra", async ({ page }) => {
  await page.goto("/fr/reading/fatha/9");
  await page.getByRole("link", { name: "Étape suivante" }).click();
  await expect(page).toHaveURL("/fr/reading/kasra");
  await page.getByRole("link", { name: "Commencer la leçon 1" }).click();
  await expect(page).toHaveURL("/fr/reading/kasra/1");
  await page.goto("/fr/reading/kasra/5");
  await expect(page.getByRole("link", { name: "Étape suivante" })).toHaveCount(
    0,
  );
});

test("une leçon se lit sur une page, avec un professeur", async ({ page }) => {
  await page.goto("/fr/reading/fatha/1");
  const words = page.getByRole("region", { name: "Lis les mots" });
  const kataba = words.getByRole("button", { name: "كَتَبَ" });
  await expect(kataba.getByText("kataba")).toBeVisible();

  await page.getByRole("switch", { name: "Lecture en dessous" }).click();
  await page.getByRole("switch", { name: "Voix" }).click();
  await expect(kataba.getByText("kataba")).toBeHidden();

  // La case touchée s'affiche en grand, avec son sens et son verset.
  await kataba.click();
  await expect(kataba.getByText("kataba")).toBeVisible();
  const status = page.getByRole("status");
  await expect(status).toBeInViewport();
  await expect(status).toContainText("il a écrit");
  await expect(status).toContainText("Sourate 2, verset 187");
  await expect(status).not.toContainText("voix");

  await page.getByRole("link", { name: "Leçon suivante" }).click();
  await expect(page).toHaveURL("/fr/reading/fatha/2");
  await page.getByRole("link", { name: "Le parcours" }).click();
  await expect(page.getByRole("img", { name: "Leçon terminée" })).toHaveCount(
    1,
  );
});

test("une réponse ratée revient au test suivant", async ({ page }) => {
  await page.goto("/fr/reading/fatha/1/practice");
  const questions = buildTest("fatha-1");
  const [missed] = questions;
  const wrong = missed.options.find(({ fr }) => fr !== missed.answer.fr)!;
  await questionCard(page, missed.text)
    .getByRole("button", { name: wrong.fr, exact: true })
    .click();
  await answerAll(page, questions);

  await page.getByRole("link", { name: "Leçon suivante" }).click();
  await page.getByRole("link", { name: "Me tester" }).click();
  await answerAll(page, buildTest("fatha-2"));
  await expect(
    page
      .getByRole("region", { name: "Révision" })
      .getByText(missed.text, { exact: true }),
  ).toBeVisible();
});

test("les lettres recouvrent exactement le mot en couleur", async ({
  page,
}) => {
  for (const lesson of ["fatha/2", "fatha/9", "kasra/3", "kasra/5"]) {
    await page.goto(`/fr/reading/${lesson}`);
    await page.evaluate(() => document.fonts.ready);
    const shifted = await page.locator("[data-letters]").evaluateAll((spans) =>
      spans.flatMap((span) => {
        const word = span.previousElementSibling as HTMLElement;
        const probe = word.cloneNode() as HTMLElement;
        probe.textContent = span.getAttribute("data-letters");
        // Hors du texte : sinon ses lettres s'attachent à celles du mot.
        probe.style.position = "absolute";
        word.after(probe);
        const gap =
          probe.getBoundingClientRect().width -
          word.getBoundingClientRect().width;
        probe.remove();
        return Math.abs(gap) > 0.5 ? [word.textContent] : [];
      }),
    );
    expect(shifted).toEqual([]);
  }
});

test("sans voix arabe, l'explication reste à l'écran", async ({ page }) => {
  await page.goto("/en/reading/fatha");
  await page.getByRole("button", { name: "ya", exact: false }).last().click();
  await expect(page.getByRole("status")).toContainText("no Arabic voice");
  await expect(page.getByRole("status")).toBeInViewport();
});

test("la lecture tient sur un petit téléphone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  for (const path of [
    "",
    "/signs",
    "/fatha",
    "/fatha/1",
    "/fatha/9",
    "/fatha/9/practice",
    "/kasra/3",
    "/kasra/5",
  ]) {
    await page.goto(`/en/reading${path}`);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("une leçon inconnue est introuvable", async ({ page }) => {
  for (const path of ["fatha/0", "fatha/10", "kasra/6"]) {
    await page.goto(`/fr/reading/${path}`);
    await expect(page.getByText("Cette page n'existe pas.")).toBeVisible();
  }
});

/** Un dixième de seconde de silence, en WAV. */
function silence() {
  const wav = Buffer.alloc(44 + 1600);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + 1600, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(16000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(1600, 40);
  return wav;
}

test("un mot se lit avec la voix de Quran.com, ou avec l'appareil", async ({
  page,
}) => {
  const asked: string[] = [];
  await page.route("https://audio.qurancdn.com/**", (route) => {
    asked.push(new URL(route.request().url()).pathname);
    return asked.length === 1
      ? route.fulfill({ contentType: "audio/wav", body: silence() })
      : route.abort();
  });
  await page.goto("/fr/reading/fatha/1");
  const words = page.getByRole("region", { name: "Lis les mots" });
  const status = page.getByRole("status");

  await words.getByRole("button", { name: "كَتَبَ" }).click();
  await expect(status).toContainText("Quran.com");
  expect(asked).toEqual(["/wbw/002_187_031.mp3"]);

  // Sans connexion, on revient à l'appareil, qui n'a pas de voix arabe ici.
  await words.getByRole("button", { name: "أَكَلَ" }).click();
  await expect(status).toContainText("pas de voix arabe");
});
