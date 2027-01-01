import type { Localized } from "@/i18n/config";
import { letters, type LetterId } from "../alphabet/letters";
import signs from "../glyphs/signs.json";
import type { GlyphWord } from "../lessons/types";

export type Text = [fr: string, en: string];

export const pair = ([fr, en]: Text): Localized => ({ fr, en });

/** Les lectures s'écrivent à l'anglaise : le français écrit « ou » et « ch ». */
export const sound = (reading: string): Localized => ({
  fr: reading
    .replaceAll("u", "ou")
    .replaceAll("sh", "ch")
    .replaceAll("ā", "â")
    .replaceAll("ī", "î")
    .replaceAll("ū", "oû"),
  en: reading,
});

export const signGlyph = (id: keyof typeof signs) => signs[id] as GlyphWord;

const vowels = { a: "\u064E", i: "\u0650", u: "\u064F" };
export type Vowel = keyof typeof vowels;

/** La lettre qui allonge chaque voyelle, et la lecture longue. */
const stretched: Record<Vowel, [letter: string, reading: string]> = {
  a: ["ا", "ā"],
  i: ["ي", "ī"],
  u: ["و", "ū"],
};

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

/** Une lettre et sa voyelle longue : « بَا », « بِي », « بُو ». */
export const longSyllable = (id: LetterId, vowel: Vowel) =>
  (id === "alif" && vowel === "a" ? "ءَ" : syllable(id, vowel)) +
  stretched[vowel][0];

/** La voyelle doublée, qui ajoute « n » à la fin d'un mot. */
const doubled: Record<Vowel, string> = {
  a: "\u064B",
  i: "\u064D",
  u: "\u064C",
};

/** Une lettre et son tanwin : « بًا », « بٍ », « بٌ ». */
export const tanwinSyllable = (id: LetterId, vowel: Vowel) =>
  (id === "alif" && vowel === "a" ? "ء" : syllable(id, vowel)[0]) +
  doubled[vowel] +
  (vowel === "a" ? "ا" : "");

/**
 * Une lettre, sa voyelle et ce qui la suit. Une voyelle s'allonge avec un Alif,
 * un petit Alif ou un Yâ sans points pour « â », un Yâ, ou un Wâw, parfois suivi
 * d'un Alif muet. Un Yâ ou un Wâw qui porte sa propre voyelle n'allonge rien.
 * Le tanwin « an » s'appuie souvent sur un Alif ou un Yâ sans points, muets.
 */
const SYLLABLE =
  /.(?:\u064E(?:ا|ى?\u0670)|\u0650ي(?![\u064B-\u0652])|\u064Fو(?:ا|(?![\u064B-\u0652]))|[\u064E-\u0650]|\u064B[اى]?|[\u064C\u064D])/g;

/** « كَتَبَ » se découpe en « كَ », « تَ » et « بَ », et « كَانَ » en « كَا » et « نَ ». */
export const syllablesOf = (text: string) => text.match(SYLLABLE) ?? [];

export const hasTanwin = (syllable: string) =>
  Object.values(doubled).includes(syllable[1]);

export const isStretched = (syllable: string) =>
  !hasTanwin(syllable) && syllable.length > 2;

export const vowelOf = (syllable: string) =>
  (Object.keys(vowels) as Vowel[]).find((vowel) =>
    [vowels[vowel], doubled[vowel]].includes(syllable[1]),
  )!;

/** Une lettre et sa voyelle courte, sans ce qui l'allonge ni le « n ». */
export const shorten = (syllable: string) =>
  syllable[0] + vowels[vowelOf(syllable)];

/** La même lettre avec une autre voyelle, de la même sorte. */
export function withOtherVowel(syllable: string, vowel: Vowel) {
  const letter = syllable[0];
  if (hasTanwin(syllable)) {
    return letter + doubled[vowel] + (vowel === "a" ? "ا" : "");
  }
  return (
    letter + vowels[vowel] + (isStretched(syllable) ? stretched[vowel][0] : "")
  );
}

/** Des sons écrits autrement, mais qui se lisent pareil, comme ةً et تًا. */
export const plain = (syllable: string) =>
  withOtherVowel(syllable.replace("ة", "ت"), vowelOf(syllable));

export function letterOf(text: string) {
  const char = text[0].replace(/[أإء]/, "ا").replace("ة", "ت");
  return letters.find((letter) => letter.char === char)!;
}

/** Le ر est épais avec la fatha ou la damma, fin avec la kasra. */
const THICK_RA = /ر(?=[\u064B\u064C\u064E\u064F])/;

/** Un son lourd : une lettre toujours lourde, ou le ر épais. */
export const isHeavy = (syllable: string) =>
  letterOf(syllable).heavy || THICK_RA.test(syllable);

/** Un début de mot : le trait montre que la suite s'attache, comme كَتَـ. */
export function startOf(syllables: string[]) {
  const text = syllables.join("");
  const last = text.replace(/[\u064E-\u0650\u0670]/g, "").at(-1)!;
  return text + (letterOf(last).joinsNext ? "ـ" : "");
}

/** La hamza ne s'écrit pas en début de lecture : « akala », mais « saʾala ». */
export const readingOf = (text: string) =>
  sound(
    syllablesOf(text)
      .map((part) => {
        const vowel = vowelOf(part);
        return (
          consonants[letterOf(part).id] +
          (isStretched(part) ? stretched[vowel][1] : vowel) +
          (hasTanwin(part) ? "n" : "")
        );
      })
      .join("")
      .replace(/^ʾ/, ""),
  );
