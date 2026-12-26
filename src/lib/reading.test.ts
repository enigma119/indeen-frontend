import { describe, expect, it } from "vitest";
import { letters } from "@/content/alphabet/letters";
import { fathaLessons } from "@/content/reading/fatha";
import {
  lettersIn,
  readingOf,
  startOf,
  textOf,
} from "@/content/reading/helpers";
import { locales } from "@/i18n/config";
import {
  buildReview,
  buildPage,
  buildTest,
  knownBefore,
  REVIEW_SIZE,
} from "./reading";

const questionsOf = (index: number, missed: string[] = []) => [
  ...buildTest(index),
  ...buildReview(index, missed),
];

it("les 28 lettres arrivent une seule fois", () => {
  expect(knownBefore(fathaLessons.length).toSorted()).toEqual(
    letters.map(({ id }) => id).toSorted(),
  );
});

it("la lecture suit les lettres, avec la hamza au milieu du mot", () => {
  expect(readingOf(["alif", "kaf", "lam"]).fr).toBe("akala");
  expect(readingOf(["sin", "alif", "lam"]).fr).toBe("saʾala");
  expect(readingOf(["shin", "kaf", "ra"])).toEqual({
    fr: "chakara",
    en: "shakara",
  });
  expect(lettersIn("سَأَلَ")).toEqual(["sin", "alif", "lam"]);
});

it("un début de mot s'allonge seulement si la lettre s'attache", () => {
  expect(startOf(["kaf", "ta"])).toBe("كَتَـ");
  expect(startOf(["waw"])).toBe("وَ");
});

describe.each(fathaLessons.map((lesson, index) => ({ index, ...lesson })))(
  "leçon $index",
  ({ index }) => {
    const known = [...knownBefore(index), ...fathaLessons[index].newLetters];

    it("ne demande que des lettres déjà apprises", () => {
      const { letters: fresh, combinations, build, read } = buildPage(index);
      for (const { letters: ids, text } of [...build, ...read]) {
        expect(textOf(ids)).toBe(text);
      }
      const onPage = [
        fresh,
        ...combinations.flatMap(({ items }) => items),
        ...[...build, ...read].map(({ letters: ids }) => ids),
      ];
      expect(onPage.flat().every((id) => known.includes(id))).toBe(true);
      for (const { letters: ids, text } of questionsOf(index)) {
        expect(
          ids.every((id) => known.includes(id)),
          text,
        ).toBe(true);
      }
    });

    it("propose trois lectures différentes, dont la bonne", () => {
      for (const { answer, options, text } of questionsOf(index)) {
        for (const locale of locales) {
          const readings = options.map((option) => option[locale]);
          expect(new Set(readings).size, text).toBe(3);
          expect(readings, text).toContain(answer[locale]);
        }
      }
    });

    it("remplit une page, sans case en double", () => {
      const { combinations, read } = buildPage(index);
      expect(read.length).toBeGreaterThanOrEqual(index === 0 ? 4 : 9);
      const cells = [
        ...combinations.flatMap(({ items }) => items.map(textOf)),
        ...read.map(({ text }) => text),
      ];
      expect(cells.length - new Set(cells).size).toBe(0);
    });

    it("ne pose jamais deux fois la même question", () => {
      const texts = questionsOf(index).map(({ text }) => text);
      expect(new Set(texts).size).toBe(texts.length);
    });
  },
);

describe("la révision", () => {
  it("est absente de la première leçon, puis toujours complète", () => {
    expect(buildReview(0, [])).toEqual([]);
    for (let index = 1; index < fathaLessons.length; index += 1) {
      expect(buildReview(index, [])).toHaveLength(REVIEW_SIZE);
    }
  });

  it("commence par ce que l'élève a raté, s'il connaît les lettres", () => {
    const missed = ["مَعَ", "بَتَ"];
    expect(buildReview(1, missed)[0].text).toBe("بَتَ");
    expect(buildReview(6, missed).map(({ text }) => text)).toContain("مَعَ");
  });
});
