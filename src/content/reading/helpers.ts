import type { Localized } from "@/i18n/config";
import { letters, type LetterId } from "../alphabet/letters";
import signs from "../glyphs/signs.json";
import type { GlyphWord } from "../lessons/types";

export type Text = [fr: string, en: string];

export const pair = ([fr, en]: Text): Localized => ({ fr, en });

/** Les lectures s'écrivent à l'anglaise : le français écrit « ou » et « ch ». */
export const sound = (reading: string): Localized => ({
  fr: reading.replaceAll("u", "ou").replaceAll("sh", "ch"),
  en: reading,
});

export const signGlyph = (id: keyof typeof signs) => signs[id] as GlyphWord;

const vowels = { a: "\u064E", i: "\u0650", u: "\u064F" };
export type Vowel = keyof typeof vowels;

const consonants: Record<LetterId, string> = {
  alif: "ʾ",
  ba: "b",
  ta: "t",
  tha: "th",
  jim: "j",
  hha: "ḥ",
  kha: "kh",
  dal: "d",
  dhal: "dh",
  ra: "r",
  zay: "z",
  sin: "s",
  shin: "sh",
  sad: "ṣ",
  dad: "ḍ",
  tta: "ṭ",
  zza: "ẓ",
  ayn: "ʿ",
  ghayn: "gh",
  fa: "f",
  qaf: "q",
  kaf: "k",
  lam: "l",
  mim: "m",
  nun: "n",
  ha: "h",
  waw: "w",
  ya: "y",
};

/** Une lettre et sa voyelle. L'Alif porte sa hamza, en dessous avec la kasra. */
export function syllable(id: LetterId, vowel: Vowel) {
  const char = letters.find((letter) => letter.id === id)!.char;
  const hamza = vowel === "i" ? "إ" : "أ";
  return (id === "alif" ? hamza : char) + vowels[vowel];
}

/** « كَتَبَ » se découpe en « كَ », « تَ » et « بَ ». */
export const syllablesOf = (text: string) =>
  text.match(/.[\u064E-\u0650]/g) ?? [];

export function letterOf(text: string) {
  const char = text[0].replace(/[أإ]/, "ا");
  return letters.find((letter) => letter.char === char)!;
}

/** Le ر est épais avec la fatha ou la damma, fin avec la kasra. */
const THICK_RA = /ر(?=[\u064E\u064F])/;

/** Un son lourd : une lettre toujours lourde, ou le ر épais. */
export const isHeavy = (syllable: string) =>
  letterOf(syllable).heavy || THICK_RA.test(syllable);

export type InkPart = { letters: string; thick: boolean };

/**
 * Les lettres sans leurs voyelles, coupées autour de chaque ر épais. Un liant
 * invisible garde la forme attachée de part et d'autre de la coupure.
 */
export function inkParts(text: string): InkPart[] {
  const parts: InkPart[] = [];
  for (const piece of text.split(/(ر(?=[\u064E\u064F]))/)) {
    const letters = piece.replace(/[\u064B-\u0652]/g, "");
    if (!letters) continue;
    const thick = piece === "ر";
    const before = parts.at(-1);
    if (thick && before && letterOf(before.letters.at(-1)!).joinsNext) {
      before.letters += "\u200D";
      parts.push({ letters: `\u200D${letters}`, thick });
    } else parts.push({ letters, thick });
  }
  return parts;
}

/** Un début de mot : le trait montre que la suite s'attache, comme كَتَـ. */
export const startOf = (syllables: string[]) =>
  syllables.join("") + (letterOf(syllables.at(-1)!).joinsNext ? "ـ" : "");

/** La hamza ne s'écrit pas en début de lecture : « akala », mais « saʾala ». */
export const readingOf = (text: string) =>
  sound(
    syllablesOf(text)
      .map((part) => {
        const vowel = Object.entries(vowels).find(
          ([, sign]) => sign === part[1],
        );
        return consonants[letterOf(part).id] + vowel![0];
      })
      .join("")
      .replace(/^ʾ/, ""),
  );
