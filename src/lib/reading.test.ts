import { describe, expect, it } from "vitest";
import { letters } from "@/content/alphabet/letters";
import { fathaLessons } from "@/content/reading/fatha";
import { lettersIn, readingOf, textOf } from "@/content/reading/helpers";
import { locales } from "@/i18n/config";
import {
  buildReview,
  buildScreens,
  knownBefore,
  REVIEW_SIZE,
  type Question,
} from "./reading";

const questionsOf = (index: number, missed: string[] = []) => [
  ...buildScreens(index).filter(
    (screen): screen is Question => screen.kind === "question",
  ),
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

describe.each(fathaLessons.map((lesson, index) => ({ index, ...lesson })))(
  "leçon $index",
  ({ index, words, rereadings }) => {
    const known = [...knownBefore(index), ...fathaLessons[index].newLetters];

    it("ne demande que des lettres déjà apprises", () => {
      for (const { letters: ids, glyph } of [...words, ...rereadings]) {
        expect(textOf(ids)).toBe(glyph.text);
      }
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
    const missed = ["ضَرَبَ", "بَتَ"];
    expect(buildReview(1, missed)[0].text).toBe("بَتَ");
    expect(buildReview(6, missed).map(({ text }) => text)).toContain("ضَرَبَ");
  });
});
