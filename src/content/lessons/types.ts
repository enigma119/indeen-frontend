import type { Localized } from "@/i18n/config";

export const audiences = ["kids", "adults"] as const;
/** Le même parcours, présenté de deux façons. */
export type Audience = (typeof audiences)[number];

export const isAudience = (value: string): value is Audience =>
  (audiences as readonly string[]).includes(value);

export type Line = Record<Audience, Localized>;

/** Un signe du mot : une lettre ou une voyelle, avec son propre tracé. */
export type GlyphSign = {
  char: string;
  kind: "letter" | "mark";
  /** Position de la lettre dans le mot. Une voyelle porte celle de sa lettre. */
  letterIndex: number;
  center: number[];
  d: string;
};

export type GlyphWord = {
  text: string;
  viewBox: number[];
  signs: GlyphSign[];
};

export type LessonLetter = {
  char: string;
  name: Localized;
  /** La lettre avec sa voyelle, puis sa lecture. */
  syllable: string;
  reading: string;
  line: Line;
};

export type Lesson = {
  slug: string;
  word: GlyphWord;
  reading: string;
  challenge: Line;
  letters: LessonLetter[];
  vowels: Line;
  /** Retrouver une syllabe entendue parmi d'autres. */
  find: { line: Line; answer: string; options: string[] };
  assemble: Line;
  read: Line;
  /** Relire les mêmes lettres dans un autre ordre, pour vérifier la lecture. */
  mix: { word: GlyphWord; line: Line; answer: string; options: string[] };
  meaning: {
    line: Line;
    translation: Localized;
    relative: { word: GlyphWord; reading: Localized; translation: Localized };
    /** Lettres du mot parent qui viennent du mot de la leçon. */
    sharedLetters: number[];
    source: Localized;
  };
  done: Line;
};
