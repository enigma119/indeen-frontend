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

const FATHA = "\u064E";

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

/** Avec une voyelle, l'Alif porte une hamza. */
const written = (id: LetterId) =>
  id === "alif" ? "أ" : letters.find((letter) => letter.id === id)!.char;

/** Des lettres avec la fatha, attachées comme dans un mot. */
export const textOf = (ids: LetterId[]) =>
  ids.map((id) => written(id) + FATHA).join("");

/** Ces lettres ne s'attachent pas à la suivante. */
const NON_JOINING: LetterId[] = ["alif", "dal", "dhal", "ra", "zay", "waw"];

/** Un début de mot : le trait montre que la suite s'attache, comme كَتَـ. */
export const startOf = (ids: LetterId[]) =>
  textOf(ids) + (NON_JOINING.includes(ids.at(-1)!) ? "" : "ـ");

/** La hamza ne s'écrit pas en début de lecture : « akala », mais « saʾala ». */
export const readingOf = (ids: LetterId[]) =>
  sound(
    ids
      .map((id) => `${consonants[id]}a`)
      .join("")
      .replace(/^ʾ/, ""),
  );

/** Les lettres d'un mot écrit avec la seule fatha. */
export const lettersIn = (text: string): LetterId[] =>
  text
    .split(FATHA)
    .filter(Boolean)
    .map((char) => letters.find(({ id }) => written(id) === char)!.id);
