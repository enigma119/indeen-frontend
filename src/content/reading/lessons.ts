import type { Localized } from "@/i18n/config";
import { letters, type LetterId } from "../alphabet/letters";
import type { GlyphWord } from "../lessons/types";
import { glyphOf, pair, sound, type Text } from "./helpers";

/** Une case à toucher : ce qui est écrit et comment on le lit. */
export type Example = { text: string; reading: Localized; heavy?: boolean };

export type LessonSection = {
  id: string;
  title: Localized;
  /** Le signe montré en grand, en couleur. */
  glyph?: GlyphWord;
  text: Localized[];
  examples?: Example[];
  /** Deux morceaux, puis ce qu'ils donnent une fois réunis. */
  sums?: { parts: Example[]; result: Example }[];
  /** Un signe présenté maintenant, mais appris dans un prochain module. */
  later?: boolean;
};

const FATHA = "\u064E";
const KASRA = "\u0650";
const DAMMA = "\u064F";

const consonants: Record<LetterId, string> = {
  alif: "",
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

/** Les 28 lettres avec la même voyelle, comme sur une page de livre. */
const allLetters = (mark: string, vowel: string): Example[] =>
  letters.map(({ id, char, heavy }) => {
    // L'Alif porte une hamza, qui passe en dessous avec la kasra.
    const base = id === "alif" ? (mark === KASRA ? "إ" : "أ") : char;
    return {
      text: base + mark,
      reading: sound(consonants[id] + vowel),
      heavy,
    };
  });

const example = (text: string, reading: string): Example => ({
  text,
  reading: sound(reading),
});

const sum = (
  first: [string, string],
  second: [string, string],
  result: [string, string],
) => ({
  parts: [example(...first), example(...second)],
  result: example(...result),
});

const texts = (...lines: Text[]) => lines.map(pair);

export const signsLesson: LessonSection[] = [
  {
    id: "why",
    title: pair(["À quoi servent ces signes ?", "What are these signs for?"]),
    text: texts(
      [
        "Une lettre arabe seule est une consonne : ب se dit « b », sans voyelle. Un petit signe posé au-dessus ou en dessous donne la voyelle.",
        "An Arabic letter alone is a consonant: ب is just “b”, with no vowel. A small sign above or below it gives the vowel.",
      ],
      [
        "La lettre ne change pas. Regarde le signe : c'est lui qui change le son.",
        "The letter does not change. Look at the sign: it is what changes the sound.",
      ],
    ),
    examples: [example("بَ", "ba"), example("بِ", "bi"), example("بُ", "bu")],
  },
  {
    id: "short",
    title: pair(["Les voyelles courtes", "The short vowels"]),
    text: texts(
      [
        "Il y en a trois : la fatha « a », la kasra « i » et la damma « ou ». Elles durent un temps, très court.",
        "There are three: the fatha “a”, the kasra “i” and the damma “u”. They last one very short beat.",
      ],
      [
        "Tu les apprends une par une dans la leçon 2.",
        "You will learn them one by one in lesson 2.",
      ],
    ),
  },
  {
    id: "sukun",
    title: pair(["Le soukoun", "The sukun"]),
    glyph: glyphOf("b"),
    text: texts([
      "Ce petit rond veut dire : pas de voyelle. On s'arrête sur la lettre. C'est la leçon 4.",
      "This small circle means: no vowel. You stop on the letter. This is lesson 4.",
    ]),
  },
  {
    id: "long",
    title: pair(["Les voyelles longues", "The long vowels"]),
    glyph: glyphOf("baa"),
    later: true,
    text: texts([
      "Une lettre ajoutée après la voyelle l'allonge : Alif pour « â », Yâ pour « î », Wâw pour « oû ». On tient le son deux temps.",
      "A letter added after the vowel stretches it: Alif for “ā”, Ya for “ī”, Waw for “ū”. You hold the sound for two beats.",
    ]),
    examples: [
      { text: "بَا", reading: pair(["bâ", "bā"]) },
      { text: "بِي", reading: pair(["bî", "bī"]) },
      { text: "بُو", reading: pair(["boû", "bū"]) },
    ],
  },
  {
    id: "tanwin",
    title: pair(["Le tanwin", "The tanwin"]),
    glyph: glyphOf("ban"),
    later: true,
    text: texts([
      "Le signe est doublé, à la fin d'un mot. On ajoute le son « n » : « an », « in », « oun ».",
      "The sign is doubled, at the end of a word. You add an “n” sound: “an”, “in”, “un”.",
    ]),
    examples: [example("بًا", "ban"), example("بٍ", "bin"), example("بٌ", "bun")],
  },
  {
    id: "shadda",
    title: pair(["La chadda", "The shadda"]),
    glyph: glyphOf("bba"),
    later: true,
    text: texts([
      "Ce signe double la lettre : on appuie dessus, puis on dit sa voyelle.",
      "This sign doubles the letter: press on it, then say its vowel.",
    ]),
    examples: [example("بَّ", "bba")],
  },
];

export const vowelsLesson: LessonSection[] = [
  {
    id: "fatha",
    title: pair(["La fatha : « a »", "The fatha: “a”"]),
    glyph: glyphOf("ba"),
    text: texts(
      [
        "Un petit trait penché, au-dessus de la lettre. Ouvre la bouche et dis « a », très court.",
        "A small slanted stroke, above the letter. Open your mouth and say “a”, very short.",
      ],
      [
        "Avec les lettres lourdes, en jaune, le « a » devient plus grave.",
        "With the heavy letters, in yellow, the “a” gets deeper.",
      ],
    ),
    examples: allLetters(FATHA, "a"),
  },
  {
    id: "kasra",
    title: pair(["La kasra : « i »", "The kasra: “i”"]),
    glyph: glyphOf("bi"),
    text: texts([
      "Le même trait, mais en dessous de la lettre. Étire un peu les lèvres et dis « i », très court.",
      "The same stroke, but below the letter. Spread your lips a little and say “i”, very short, as in “sit”.",
    ]),
    examples: allLetters(KASRA, "i"),
  },
  {
    id: "damma",
    title: pair(["La damma : « ou »", "The damma: “u”"]),
    glyph: glyphOf("bu"),
    text: texts([
      "Une petite boucle, au-dessus de la lettre. Arrondis les lèvres et dis « ou », très court.",
      "A small loop, above the letter. Round your lips and say “u”, very short, as in “put”.",
    ]),
    examples: allLetters(DAMMA, "u"),
  },
];

export const joinLesson: LessonSection[] = [
  {
    id: "one-by-one",
    title: pair(["Lis une lettre à la fois", "Read one letter at a time"]),
    text: texts(
      [
        "L'arabe se lit de droite à gauche. Dis la première lettre avec sa voyelle, puis la deuxième avec la sienne.",
        "Arabic is read from right to left. Say the first letter with its vowel, then the second with its own.",
      ],
      [
        "Redis-les sans t'arrêter entre les deux : « ma… ʿa », puis « maʿa ».",
        "Say them again without stopping in between: “ma… ʿa”, then “maʿa”.",
      ],
    ),
    sums: [sum(["مَ", "ma"], ["عَ", "ʿa"], ["مَعَ", "maʿa"])],
  },
  {
    id: "shape",
    title: pair(["Les lettres se donnent la main", "The letters hold hands"]),
    text: texts([
      "En se liant, les lettres changent un peu de forme, mais pas de son. Retrouve les points et le corps de la lettre.",
      "When they join, letters change shape a little, but not sound. Look for the dots and the body of the letter.",
    ]),
    sums: [
      sum(["لَ", "la"], ["كَ", "ka"], ["لَكَ", "laka"]),
      sum(["هُ", "hu"], ["وَ", "wa"], ["هُوَ", "huwa"]),
    ],
  },
  {
    id: "look",
    title: pair(["Regarde chaque signe", "Look at each sign"]),
    text: texts([
      "Les mêmes lettres avec d'autres voyelles se lisent autrement. Ne devine pas le mot : lis le signe.",
      "The same letters with other vowels are read differently. Do not guess the word: read the sign.",
    ]),
    examples: [example("لَمَ", "lama"), example("لِمَ", "lima")],
  },
];

export const sukunLesson: LessonSection[] = [
  {
    id: "stop",
    title: pair(["Pas de voyelle", "No vowel"]),
    glyph: glyphOf("b"),
    text: texts([
      "Le soukoun est un petit rond au-dessus de la lettre. La lettre se dit sans « a », sans « i » et sans « ou ».",
      "The sukun is a small circle above the letter. You say the letter with no “a”, no “i” and no “u”.",
    ]),
  },
  {
    id: "close",
    title: pair(["Elle ferme le son d'avant", "It closes the sound before"]),
    text: texts([
      "On ne la lit pas seule : on l'accroche à la lettre d'avant. « mi », puis « n », donne « min ».",
      "You do not read it alone: you attach it to the letter before. “mi”, then “n”, gives “min”.",
    ]),
    sums: [
      sum(["مِ", "mi"], ["نْ", "n"], ["مِنْ", "min"]),
      sum(["قُ", "qu"], ["لْ", "l"], ["قُلْ", "qul"]),
    ],
  },
  {
    id: "compare",
    title: pair(["Entends la différence", "Hear the difference"]),
    text: texts([
      "Avec une voyelle, on lit deux sons. Avec le soukoun, on n'en lit qu'un.",
      "With a vowel, you read two beats. With the sukun, only one.",
    ]),
    examples: [example("لَمَ", "lama"), example("لَمْ", "lam")],
  },
];
