import type { Localized } from "@/i18n/config";
import type { GlyphWord } from "../lessons/types";
import { glyphOf, pair, sound, type GlyphId, type Text } from "./helpers";
import {
  joinLesson,
  signsLesson,
  sukunLesson,
  vowelsLesson,
  type LessonSection,
} from "./lessons";

export type ReadingCard = {
  id: GlyphId;
  glyph: GlyphWord;
  /** Le mot coupé comme on le lit : une lettre et son signe à la fois. */
  parts: { text: string; reading: Localized }[];
  reading: Localized;
  line: Localized;
  /** Absent pour une simple syllabe. */
  meaning?: { translation: Localized; surah: number; verse: number };
};

/** Lire un mot affiché. */
export type ReadingQuestion = {
  id: GlyphId;
  glyph: GlyphWord;
  answer: Localized;
  options: Localized[];
};

/** Retrouver un signe à partir de son nom. */
export type SignQuestion = {
  id: string;
  prompt: Localized;
  answer: string;
  options: string[];
};

export type ReadingStep = {
  id: string;
  /** Signe ou mot qui résume l'étape. */
  sample: string;
  title: Localized;
  summary: Localized;
  /** On apprend d'abord. */
  lesson: LessonSection[];
  /** Puis on s'entraîne : des signes à nommer, des mots à découvrir, à relire. */
  signs: SignQuestion[];
  cards: ReadingCard[];
  questions: ReadingQuestion[];
};

const card = (
  id: GlyphId,
  readings: string[],
  line: Text,
  meaning?: [translation: Text, surah: number, verse: number],
): ReadingCard => {
  const glyph = glyphOf(id);
  return {
    id,
    glyph,
    parts: (glyph.text.match(/\P{M}\p{M}*/gu) ?? []).map((text, index) => ({
      text,
      reading: sound(readings[index]),
    })),
    reading: sound(readings.join("")),
    line: pair(line),
    meaning: meaning && {
      translation: pair(meaning[0]),
      surah: meaning[1],
      verse: meaning[2],
    },
  };
};

const question = (
  id: GlyphId,
  answer: string,
  options: string[],
): ReadingQuestion => ({
  id,
  glyph: glyphOf(id),
  answer: sound(answer),
  options: options.map(sound),
});

const JOIN: Text = [
  "Commence à droite. Lis chaque lettre avec sa voyelle, puis enchaîne.",
  "Start on the right. Read each letter with its vowel, then join them.",
];
const CLOSE: Text = [
  "Lis la première lettre avec sa voyelle, puis ferme avec la deuxième.",
  "Read the first letter with its vowel, then close with the second one.",
];

const SIGNS = ["بَ", "بِ", "بُ", "بْ"];
const sign = (id: string, prompt: Text, answer: string, shift: number) => ({
  id,
  prompt: pair(prompt),
  answer,
  options: [...SIGNS.slice(shift), ...SIGNS.slice(0, shift)],
});

export const readingSteps: ReadingStep[] = [
  {
    id: "signs",
    sample: "بُ",
    title: pair(["Les types de voyelles", "The types of vowels"]),
    summary: pair([
      "Fatha, kasra, damma, soukoun : à quoi servent ces petits signes ?",
      "Fatha, kasra, damma, sukun: what are these small signs for?",
    ]),
    lesson: signsLesson,
    signs: [
      sign("kasra", ["Touche la kasra.", "Tap the kasra."], "بِ", 0),
      sign("damma", ["Touche la damma.", "Tap the damma."], "بُ", 1),
      sign("sukun", ["Touche le soukoun.", "Tap the sukun."], "بْ", 2),
      sign("fatha", ["Touche la fatha.", "Tap the fatha."], "بَ", 3),
    ],
    cards: [],
    questions: [],
  },
  {
    id: "vowels",
    sample: glyphOf("ba").text,
    title: pair(["Les trois voyelles", "The three vowels"]),
    summary: pair([
      "Un petit signe au-dessus ou en dessous de la lettre donne le son a, i ou « ou ».",
      "A small sign above or below the letter gives the sound a, i or u.",
    ]),
    lesson: vowelsLesson,
    signs: [],
    cards: [],
    questions: [
      question("sa", "sa", ["si", "sa", "su"]),
      question("mu", "mu", ["mu", "ma", "mi"]),
      question("ni", "ni", ["na", "nu", "ni"]),
      question("da", "da", ["da", "di", "du"]),
      question("ki", "ki", ["ku", "ki", "ka"]),
      question("lu", "lu", ["la", "li", "lu"]),
    ],
  },
  {
    id: "two-letters",
    sample: glyphOf("maa").text,
    title: pair(["Deux lettres, deux voyelles", "Two letters, two vowels"]),
    summary: pair([
      "Lis une lettre, puis l'autre, et réunis-les en un seul mot.",
      "Read one letter, then the other, and join them into one word.",
    ]),
    lesson: joinLesson,
    signs: [],
    cards: [
      card("maa", ["ma", "ʿa"], JOIN, [["avec", "with"], 2, 43]),
      card("laka", ["la", "ka"], JOIN, [["pour toi", "for you"], 2, 30]),
      card("huwa", ["hu", "wa"], JOIN, [["il, lui", "he"], 112, 1]),
      card("hiya", ["hi", "ya"], JOIN, [["elle", "she"], 97, 5]),
      card("bika", ["bi", "ka"], JOIN, [
        ["par toi, avec toi", "by you, with you"],
        4,
        41,
      ]),
      card("lima", ["li", "ma"], JOIN, [["pourquoi", "why"], 61, 2]),
    ],
    questions: [
      question("huwa", "huwa", ["hawa", "huwa", "hiwa"]),
      question("maa", "maʿa", ["maʿa", "miʿa", "maʿu"]),
      question("bika", "bika", ["baka", "biku", "bika"]),
      question("lima", "lima", ["lima", "lama", "limu"]),
      question("laka", "laka", ["lika", "laka", "laki"]),
      question("hiya", "hiya", ["huya", "hiyu", "hiya"]),
    ],
  },
  {
    id: "sukun",
    sample: glyphOf("min").text,
    title: pair(["Le soukoun", "The sukun"]),
    summary: pair([
      "Le petit rond dit que la lettre n'a pas de voyelle. Elle ferme le son.",
      "The small circle means the letter has no vowel. It closes the sound.",
    ]),
    lesson: sukunLesson,
    signs: [],
    cards: [
      card(
        "min",
        ["mi", "n"],
        [
          "Le petit rond s'appelle le soukoun : pas de voyelle ici. Dis « mi », puis ferme avec « n ».",
          "The small circle is called the sukun: no vowel here. Say “mi”, then close with “n”.",
        ],
        [["de, depuis", "from"], 106, 4],
      ),
      card("qul", ["qu", "l"], CLOSE, [["dis", "say"], 112, 1]),
      card("hum", ["hu", "m"], CLOSE, [["ils, eux", "they"], 107, 5]),
      card("lam", ["la", "m"], CLOSE, [
        ["ne… pas (pour le passé)", "did not"],
        112,
        3,
      ]),
      card("hal", ["ha", "l"], CLOSE, [
        ["est-ce que", "a word that opens a question"],
        88,
        1,
      ]),
      card("bal", ["ba", "l"], CLOSE, [["mais plutôt", "but rather"], 87, 16]),
    ],
    questions: [
      question("hum", "hum", ["humu", "ham", "hum"]),
      question("min", "min", ["min", "mina", "mun"]),
      question("bal", "bal", ["bala", "bal", "bil"]),
      question("qul", "qul", ["qal", "qulu", "qul"]),
      question("hal", "hal", ["hal", "hil", "hala"]),
      question("lam", "lam", ["lama", "lam", "lum"]),
    ],
  },
];

export const getReadingStep = (id: string) =>
  readingSteps.find((step) => step.id === id);
