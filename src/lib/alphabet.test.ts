import { describe, expect, it } from "vitest";
import {
  getLetter,
  groups,
  letters,
  lettersOf,
  zones,
} from "@/content/alphabet/letters";
import { buildQuestions, formOf, indexInWord } from "./alphabet";

const alphabet = [..."ابتثجحخدذرزسشصضطظعغفقكلمنهوي"];

describe("l'alphabet", () => {
  it("contient les 28 lettres dans l'ordre", () => {
    expect(letters.map(({ char }) => char)).toEqual(alphabet);
  });

  it("range chaque lettre dans un seul groupe, sans changer l'ordre", () => {
    expect(groups.flat()).toEqual(letters.map(({ id }) => id));
  });

  it("marque les sept lettres lourdes", () => {
    const heavy = letters.filter((letter) => letter.heavy);
    expect(heavy.map(({ char }) => char).join("")).toBe("خصضطظغق");
  });

  it("utilise chaque endroit de la bouche au moins une fois", () => {
    expect(new Set(letters.map(({ zone }) => zone))).toEqual(new Set(zones));
  });

  it.each(letters)("explique $id dans les deux langues", (letter) => {
    const { name, sound, word } = letter;
    for (const text of [name, sound, word.reading, word.translation]) {
      expect(text.fr.trim()).not.toBe("");
      expect(text.en.trim()).not.toBe("");
    }
    expect(indexInWord(letter)).toBeTypeOf("number");
  });
});

describe("les formes d'une lettre", () => {
  const forms = (id: string) => {
    const letter = getLetter(id)!;
    return (["start", "middle", "end"] as const).map((p) => formOf(letter, p));
  };

  it("s'attachent des deux côtés", () => {
    expect(forms("ba")).toEqual(["بـ", "ـبـ", "ـب"]);
  });

  it("ne se lient pas à la suivante pour les six lettres isolées", () => {
    expect(forms("dal")).toEqual(["د", "ـد", "ـد"]);
    expect(letters.filter(({ joinsNext }) => !joinsNext)).toHaveLength(6);
  });
});

describe.each(groups)("le jeu du groupe %s", (...group) => {
  it("demande chaque lettre seule, puis dans un mot", () => {
    const members = lettersOf(group);
    const questions = buildQuestions(members);
    for (const kind of ["name", "form"]) {
      const asked = questions.filter((question) => question.kind === kind);
      expect(new Set(asked.map(({ letter }) => letter.id))).toEqual(
        new Set(members.map(({ id }) => id)),
      );
    }
    for (const { letter, options } of questions) {
      expect(options).toContain(letter.char);
    }
  });
});
