import type { Localized } from "@/i18n/config";
import type { LetterId } from "../alphabet/letters";
import {
  longSyllable,
  pair,
  syllable,
  tanwinSyllable,
  type Text,
  type Vowel,
} from "./helpers";
import type { LessonSection } from "./lessons";

export type ReadingWord = {
  text: string;
  translation: Localized;
  surah: number;
  verse: number;
};

export type ReadingLesson = {
  title: Localized;
  /** Les lettres qui arrivent dans cette leçon, avec leur voyelle. */
  newSyllables: string[];
  /** Des sons voisins à ne pas confondre. */
  pairs: [string, string][];
  /** Une phrase à lire avant la leçon, quand une écriture nouvelle arrive. */
  note?: Localized;
  /** La même lettre, avec la voyelle courte puis longue, ou puis le tanwin. */
  lengths: [string, string][];
  /** Des lettres voisines avec les trois signes, lues une par une. */
  mixed: string[];
  /** Deux mots qui ne diffèrent que par leurs voyelles. */
  contrasts: [ReadingWord, ReadingWord][];
  /** Construits lettre par lettre, puis lus en entier. */
  words: ReadingWord[];
  /** Lus en entier, sans construction. */
  rereadings: ReadingWord[];
};

/** Une étape du parcours : un signe, ou une révision, expliqué puis travaillé en leçons. */
export type Stage = {
  id: "fatha" | "kasra" | "damma" | "review" | "long" | "tanwin";
  title: Localized;
  summary: Localized;
  /** Le titre de la page qui montre le signe sur les 28 lettres. */
  discover: Localized;
  intro: LessonSection[];
  lessons: ReadingLesson[];
  /** Le message à la fin de la dernière leçon. */
  done: Localized;
};

export const word = (
  text: string,
  translation: Text,
  surah: number,
  verse: number,
): ReadingWord => ({ text, translation: pair(translation), surah, verse });

export const lesson = (
  title: Text,
  content: Partial<Omit<ReadingLesson, "title">>,
): ReadingLesson => ({
  title: pair(title),
  newSyllables: [],
  pairs: [],
  lengths: [],
  mixed: [],
  contrasts: [],
  words: [],
  rereadings: [],
  ...content,
});

export const withVowel = (vowel: Vowel, ids: LetterId[]) =>
  ids.map((id) => syllable(id, vowel));

/** Chaque lettre avec la voyelle courte, puis longue. */
export const bothLengths = (vowel: Vowel, ids: LetterId[]) =>
  ids.map((id): [string, string] => [
    syllable(id, vowel),
    longSyllable(id, vowel),
  ]);

/** Chaque lettre avec la voyelle courte, puis doublée. */
export const withAndWithoutN = (vowel: Vowel, ids: LetterId[]) =>
  ids.map((id): [string, string] => [
    syllable(id, vowel),
    tanwinSyllable(id, vowel),
  ]);
