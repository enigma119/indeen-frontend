import type { Localized } from "@/i18n/config";
import { letters, type LetterId } from "../alphabet/letters";
import type { GlyphWord } from "../lessons/types";
import {
  isHeavy,
  pair,
  readingOf,
  signGlyph,
  sound,
  syllable,
  type Text,
  type Vowel,
} from "./helpers";

/** Une case à toucher : ce qui est écrit et comment on le lit. */
export type Example = { text: string; reading: Localized; heavy?: boolean };

export type LessonSection = {
  id: string;
  title: Localized;
  /** Le signe montré en grand, en couleur. */
  glyph?: GlyphWord;
  text: Localized[];
  examples?: Example[];
  /** Un signe présenté maintenant, mais appris dans un prochain module. */
  later?: boolean;
};

/** Les 28 lettres avec une même voyelle. */
const allLetters = (vowel: Vowel): Example[] =>
  letters.map(({ id }) => {
    const text = syllable(id, vowel);
    return { text, reading: readingOf(text), heavy: isHeavy(text) };
  });

const example = (text: string, reading: string): Example => ({
  text,
  reading: sound(reading),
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
        "Tu les apprends une par une, en commençant par la fatha.",
        "You will learn them one by one, starting with the fatha.",
      ],
    ),
  },
  {
    id: "sukun",
    title: pair(["Le soukoun", "The sukun"]),
    glyph: signGlyph("b"),
    later: true,
    text: texts([
      "Ce petit rond veut dire : pas de voyelle. On s'arrête sur la lettre.",
      "This small circle means: no vowel. You stop on the letter.",
    ]),
  },
  {
    id: "long",
    title: pair(["Les voyelles longues", "The long vowels"]),
    glyph: signGlyph("baa"),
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
    glyph: signGlyph("ban"),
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
    glyph: signGlyph("bba"),
    later: true,
    text: texts([
      "Ce signe double la lettre : on appuie dessus, puis on dit sa voyelle.",
      "This sign doubles the letter: press on it, then say its vowel.",
    ]),
    examples: [example("بَّ", "bba")],
  },
];

export const fathaIntro: LessonSection[] = [
  {
    id: "fatha",
    title: pair(["La fatha : « a »", "The fatha: “a”"]),
    glyph: signGlyph("ba"),
    text: texts(
      [
        "Un petit trait penché, au-dessus de la lettre. Ouvre la bouche et dis « a », très court.",
        "A small slanted stroke, above the letter. Open your mouth and say “a”, very short.",
      ],
      [
        "Avec les lettres lourdes, en orange, le « a » devient plus grave.",
        "With the heavy letters, in orange, the “a” gets deeper.",
      ],
      [
        "Le ر est épais avec la fatha : le fond de la langue se lève. Sa case est donc en orange.",
        "The ر is thick with the fatha: the back of the tongue rises. So its box is orange.",
      ],
    ),
    examples: allLetters("a"),
  },
];

export const kasraIntro: LessonSection[] = [
  {
    id: "kasra",
    title: pair(["La kasra : « i »", "The kasra: “i”"]),
    glyph: signGlyph("bi"),
    text: texts(
      [
        "Le même petit trait que la fatha, mais sous la lettre. Étire les lèvres et dis « i », très court.",
        "The same small stroke as the fatha, but below the letter. Stretch your lips and say “i”, very short.",
      ],
      [
        "Avec l'Alif, la hamza descend aussi sous la lettre : إِ.",
        "With the Alif, the hamza also moves below the letter: إِ.",
      ],
      [
        "Les lettres lourdes, en orange, restent lourdes, mais moins qu'avec la fatha.",
        "The heavy letters, in orange, stay heavy, but less than with the fatha.",
      ],
      [
        "Le ر devient fin avec la kasra : la langue reste basse. Sa case n'est donc plus en orange.",
        "The ر becomes thin with the kasra: the tongue stays low. So its box is no longer orange.",
      ],
    ),
    examples: allLetters("i"),
  },
];

export const dammaIntro: LessonSection[] = [
  {
    id: "damma",
    title: pair(["La damma : « ou »", "The damma: “u”"]),
    glyph: signGlyph("bu"),
    text: texts(
      [
        "Un petit signe rond avec une queue, au-dessus de la lettre. Il ressemble à un petit و.",
        "A small round sign with a tail, above the letter. It looks like a small و.",
      ],
      [
        "Arrondis les lèvres et dis « ou », très court.",
        "Round your lips and say “u”, as in “put”, very short.",
      ],
      [
        "Avec les lettres lourdes, en orange, le « ou » devient plus grave.",
        "With the heavy letters, in orange, the “u” gets deeper.",
      ],
      [
        "Le ر redevient épais avec la damma, comme avec la fatha. Sa case est donc en orange.",
        "The ر is thick again with the damma, as with the fatha. So its box is orange.",
      ],
    ),
    examples: allLetters("u"),
  },
];

/** Une même lettre avec les trois signes, à comparer. */
const threeSigns = (id: LetterId): Example[] =>
  (["a", "i", "u"] as const).map((vowel) => {
    const text = syllable(id, vowel);
    return { text, reading: readingOf(text), heavy: isHeavy(text) };
  });

export const reviewIntro: LessonSection[] = [
  {
    id: "compare",
    title: pair(["Trois signes, trois sons", "Three signs, three sounds"]),
    text: texts([
      "La fatha au-dessus dit « a », la kasra en dessous dit « i », la damma au-dessus dit « ou ». Regarde le signe avant de lire.",
      "The fatha above says “a”, the kasra below says “i”, the damma above says “u”. Look at the sign before you read.",
    ]),
    examples: threeSigns("ba"),
  },
  {
    id: "heavy",
    title: pair(["Une lettre lourde", "A heavy letter"]),
    text: texts([
      "Le ص reste lourd avec les trois signes.",
      "The ص stays heavy with all three signs.",
    ]),
    examples: threeSigns("sad"),
  },
  {
    id: "ra",
    title: pair(["Le ر change", "The ر changes"]),
    text: texts([
      "Il est épais avec la fatha et la damma, en orange, et fin avec la kasra.",
      "It is thick with the fatha and the damma, in orange, and thin with the kasra.",
    ]),
    examples: threeSigns("ra"),
  },
];

const pairOf = (short: string, long: string): Example[] =>
  [short, long].map((text) => ({
    text,
    reading: readingOf(text),
    heavy: isHeavy(text),
  }));

export const longIntro: LessonSection[] = [
  {
    id: "alif",
    title: pair(["L'Alif allonge le « a »", "The Alif stretches the “a”"]),
    glyph: signGlyph("baa"),
    text: texts(
      [
        "Jusqu'ici, chaque voyelle durait un temps. Une voyelle longue dure deux temps.",
        "Until now, each vowel lasted one beat. A long vowel lasts two beats.",
      ],
      [
        "Un Alif après la fatha : on garde la bouche ouverte et on tient « â ». L'Alif ne porte aucun signe.",
        "An Alif after the fatha: keep your mouth open and hold “ā”. The Alif carries no sign.",
      ],
    ),
    examples: pairOf("بَ", "بَا"),
  },
  {
    id: "small-alif",
    title: pair(["Le petit Alif", "The small Alif"]),
    glyph: signGlyph("dhaa"),
    text: texts([
      "Dans le Coran, l'Alif est parfois écrit en tout petit au-dessus de la lettre, ou au-dessus d'un ى sans points à la fin du mot. On lit le même « â ».",
      "In the Quran, the Alif is sometimes written very small above the letter, or above a ى without dots at the end of a word. You read the same “ā”.",
    ]),
  },
  {
    id: "ya",
    title: pair(["Le Yâ allonge le « i »", "The Ya stretches the “i”"]),
    glyph: signGlyph("bii"),
    text: texts([
      "Un Yâ sans signe après la kasra : on garde les lèvres étirées et on tient « î » deux temps.",
      "A Ya with no sign after the kasra: keep your lips stretched and hold “ī” for two beats.",
    ]),
    examples: pairOf("بِ", "بِي"),
  },
  {
    id: "waw",
    title: pair(["Le Wâw allonge le « ou »", "The Waw stretches the “u”"]),
    glyph: signGlyph("buu"),
    text: texts([
      "Un Wâw sans signe après la damma : on garde les lèvres rondes et on tient « oû » deux temps.",
      "A Waw with no sign after the damma: keep your lips round and hold “ū” for two beats.",
    ]),
    examples: pairOf("بُ", "بُو"),
  },
];

export const tanwinIntro: LessonSection[] = [
  {
    id: "an",
    title: pair(["La fatha doublée : « an »", "The doubled fatha: “an”"]),
    glyph: signGlyph("ban"),
    text: texts(
      [
        "À la fin d'un mot, la voyelle est parfois écrite deux fois. On la lit une seule fois, puis on ajoute « n ». C'est le tanwin.",
        "At the end of a word, the vowel is sometimes written twice. You read it once, then add “n”. This is the tanwin.",
      ],
      [
        "On entend bien le « n », comme dans « canne », pas comme dans « enfant ». L'Alif écrit après ne se lit pas.",
        "The “n” is clear, as in “Anna”. The Alif written after it is not read.",
      ],
    ),
    examples: pairOf("بَ", "بًا"),
  },
  {
    id: "ta-marbuta",
    title: pair(["Le tâ fermé : ة", "The closed ta: ة"]),
    glyph: signGlyph("tan"),
    text: texts([
      "Cette lettre ne vient qu'à la fin d'un mot. Avec une voyelle ou un tanwin, elle se lit « t ». Elle n'a pas besoin d'Alif pour « an ».",
      "This letter only comes at the end of a word. With a vowel or a tanwin, it reads “t”. It needs no Alif for “an”.",
    ]),
    examples: pairOf("تًا", "ةً"),
  },
  {
    id: "in",
    title: pair(["La kasra doublée : « in »", "The doubled kasra: “in”"]),
    glyph: signGlyph("bin"),
    text: texts([
      "Deux petits traits sous la lettre. On dit « i », puis « n », comme dans « mine ».",
      "Two small strokes below the letter. Say “i”, then “n”, as in “pin”.",
    ]),
    examples: pairOf("بِ", "بٍ"),
  },
  {
    id: "un",
    title: pair(["La damma doublée : « oun »", "The doubled damma: “un”"]),
    glyph: signGlyph("bun"),
    text: texts([
      "Deux dammas au-dessus de la lettre, parfois attachées l'une à l'autre. On dit « ou », puis « n ».",
      "Two dammas above the letter, sometimes joined together. Say “u” as in “put”, then “n”.",
    ]),
    examples: pairOf("بُ", "بٌ"),
  },
];

/** Retrouver un signe à partir de son nom. */
export const signQuestions = [
  {
    id: "kasra",
    prompt: pair(["Touche la kasra.", "Tap the kasra."]),
    answer: "بِ",
  },
  {
    id: "damma",
    prompt: pair(["Touche la damma.", "Tap the damma."]),
    answer: "بُ",
  },
  {
    id: "sukun",
    prompt: pair(["Touche le soukoun.", "Tap the sukun."]),
    answer: "بْ",
  },
  {
    id: "fatha",
    prompt: pair(["Touche la fatha.", "Tap the fatha."]),
    answer: "بَ",
  },
];
