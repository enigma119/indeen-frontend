import { describe, expect, it } from "vitest";
import { letters } from "@/content/alphabet/letters";
import {
  letterOf,
  plain,
  readingOf,
  startOf,
  syllablesOf,
} from "@/content/reading/helpers";
import { stages } from "@/content/reading/stages";
import { locales } from "@/i18n/config";
import {
  buildPage,
  buildReview,
  buildTest,
  knownDuring,
  REVIEW_SIZE,
} from "./reading";

const lessons = stages.flatMap(({ id, lessons }) =>
  lessons.map((_, index) => ({ id: `${id}-${index + 1}` })),
);

const questionsOf = (id: string) => [...buildTest(id), ...buildReview(id, [])];

const signStages = stages.filter(({ id }) =>
  ["fatha", "kasra", "damma"].includes(id),
);

it.each(signStages)("l'étape $id fait lire les 28 lettres", ({ lessons }) => {
  const ids = lessons
    .flatMap(({ newSyllables }) => newSyllables)
    .map((syllable) => letterOf(syllable).id);
  expect(ids.toSorted()).toEqual(letters.map(({ id }) => id).toSorted());
});

it("les voyelles longues font lire les 28 lettres, trois fois", () => {
  const { lessons } = stages.find(({ id }) => id === "long")!;
  const long = lessons.flatMap(({ lengths }) =>
    lengths.map(([, long]) => long),
  );
  expect(new Set(long).size).toBe(84);
});

it("une voyelle longue se lit de la même façon, quelle que soit l'écriture", () => {
  expect(syllablesOf("كَانَ")).toEqual(["كَا", "نَ"]);
  expect(readingOf("هَٰذَا")).toEqual({ fr: "hâdhâ", en: "hādhā" });
  expect(readingOf("عَلَىٰ").fr).toBe("ʿalâ");
  expect(readingOf("قَالُوا").fr).toBe("qâloû");
  expect(readingOf("تُدِيرُونَهَا").fr).toBe("toudîroûnahâ");
  // Le Yâ et le Wâw qui portent une voyelle restent des lettres.
  expect(readingOf("نَسِيَ").fr).toBe("nasiya");
  expect(readingOf("هُوَ").fr).toBe("houwa");
});

it("le tanwin ajoute « n », quelle que soit la lettre qui le porte", () => {
  const { lessons } = stages.find(({ id }) => id === "tanwin")!;
  const signs = lessons.flatMap(({ lengths }) =>
    lengths.map(([, sign]) => sign),
  );
  expect(new Set(signs).size).toBe(84);
  expect(readingOf("نَارًا").fr).toBe("nâran");
  expect(readingOf("هُدًى")).toEqual({ fr: "houdan", en: "hudan" });
  expect(readingOf("ءَايَةً").fr).toBe("âyatan");
  expect(readingOf("نُورٌ").fr).toBe("noûroun");
  expect(plain("ةً")).toBe(plain("تًا"));
});

it("le piège du tanwin est d'oublier le « n »", () => {
  const nar = buildTest("tanwin-1").find(({ text }) => text === "نَارًا");
  expect(nar?.options.map(({ fr }) => fr)).toContain("nâra");
});

it("le piège d'une voyelle longue est de la lire trop vite", () => {
  const optionsOf = (id: string, asked: string) =>
    buildTest(id)
      .find(({ text }) => text === asked)
      ?.options.map(({ fr }) => fr);
  expect(optionsOf("long-1", "كَانَ")).toContain("kana");
  expect(optionsOf("long-1", "دَا")).toContain("da");
});

it("la lecture suit les voyelles, avec la hamza au milieu du mot", () => {
  expect(readingOf("أَكَلَ").fr).toBe("akala");
  expect(readingOf("سَأَلَ").fr).toBe("saʾala");
  expect(readingOf("لِأَهَبَ").fr).toBe("liʾahaba");
  expect(readingOf("إِ").fr).toBe("i");
  expect(readingOf("شِيَعِ")).toEqual({ fr: "chiyaʿi", en: "shiyaʿi" });
});

it("un début de mot s'allonge seulement si la lettre s'attache", () => {
  expect(startOf(["كَ", "تَ"])).toBe("كَتَـ");
  expect(startOf(["وَ"])).toBe("وَ");
  expect(startOf(["كَا"])).toBe("كَا");
  expect(startOf(["فِي"])).toBe("فِيـ");
  expect(startOf(["هَٰ"])).toBe("هَٰـ");
});

it("un mot se construit en ajoutant une lettre à chaque case", () => {
  const { build } = buildPage("fatha-1");
  const kataba = build.find(({ word }) => word.text === "كَتَبَ");
  expect(kataba?.parts).toEqual([
    { shown: "كَـ", text: "كَ" },
    { shown: "كَتَـ", text: "كَتَ" },
  ]);
});

it("avec la kasra, le piège est de lire une fatha", () => {
  const amila = buildTest("kasra-1").find(({ text }) => text === "عَمِلَ");
  expect(amila?.options.map(({ fr }) => fr)).toContain("ʿamala");
});

it("deux mots comparés ont les mêmes lettres, avec d'autres voyelles", () => {
  const bare = (text: string) => text.replace(/[\u064E-\u0650]/g, "");
  const { contrasts } = buildPage("review-1");
  expect(contrasts).toHaveLength(6);
  for (const [one, other] of contrasts) {
    expect(bare(one.text)).toBe(bare(other.text));
    expect(one.text).not.toBe(other.text);
  }
});

it("sur une lettre seule, le test propose les trois signes", () => {
  const [first] = buildTest("review-1");
  expect(first.options.map(({ fr }) => fr).toSorted()).toEqual([
    "ta",
    "ti",
    "tou",
  ]);
});

describe.each(lessons)("la leçon $id", ({ id }) => {
  const known = knownDuring(id);
  const unknownIn = (texts: string[]) =>
    texts.filter((text) => {
      const parts = syllablesOf(text);
      return (
        parts.join("") !== text ||
        !parts.every((part) => known.includes(plain(part)))
      );
    });

  it("ne demande que des lettres et des signes déjà appris", () => {
    const { combinations, contrasts, build, read } = buildPage(id);
    const texts = [
      ...combinations.flatMap(({ items }) => items),
      ...contrasts.flat().map(({ text }) => text),
      ...build.map(({ word }) => word.text),
      ...read.map(({ text }) => text),
      ...questionsOf(id).map(({ text }) => text),
    ];
    expect(unknownIn(texts)).toEqual([]);
  });

  it("propose trois lectures différentes, dont la bonne", () => {
    for (const { answer, options, text } of questionsOf(id)) {
      for (const locale of locales) {
        const readings = options.map((option) => option[locale]);
        expect(new Set(readings).size, text).toBe(3);
        expect(readings, text).toContain(answer[locale]);
      }
    }
  });

  it("remplit une page, sans case en double", () => {
    const { combinations, contrasts, read } = buildPage(id);
    if (id !== "fatha-1") expect(read.length).toBeGreaterThanOrEqual(7);
    const cells = [
      ...combinations.flatMap(({ items }) => items),
      ...contrasts.flat().map(({ text }) => text),
      ...read.map(({ text }) => text),
    ];
    const doubles = cells.filter((cell, index) => cells.indexOf(cell) < index);
    expect(doubles).toEqual([]);
  });

  it("ne pose jamais deux fois la même question", () => {
    const texts = questionsOf(id).map(({ text }) => text);
    expect(new Set(texts).size).toBe(texts.length);
  });
});

describe("la révision", () => {
  it("est absente de la première leçon, puis toujours complète", () => {
    const [first, ...others] = lessons;
    expect(buildReview(first.id, [])).toEqual([]);
    for (const { id } of others) {
      expect(buildReview(id, []), id).toHaveLength(REVIEW_SIZE);
    }
  });

  it("commence par ce que l'élève a raté, s'il connaît les lettres", () => {
    const missed = ["مَعَ", "بَتَ"];
    const textsOf = (id: string) =>
      buildReview(id, missed).map(({ text }) => text);
    expect(textsOf("fatha-2")[0]).toBe("بَتَ");
    expect(textsOf("fatha-2")).not.toContain("مَعَ");
    expect(textsOf("kasra-2").slice(0, 2)).toEqual(missed);
  });
});
