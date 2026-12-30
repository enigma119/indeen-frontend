import type { LetterId } from "../alphabet/letters";
import { dammaStage } from "./damma";
import { fathaStage } from "./fatha";
import { pair, syllable, type Vowel } from "./helpers";
import { kasraStage } from "./kasra";
import { reviewIntro } from "./lessons";
import { lesson, word, type ReadingWord, type Stage } from "./stage";

/** Un mot déjà lu dans une étape d'avant, avec son sens et son verset. */
export const known = (text: string): ReadingWord =>
  [fathaStage, kasraStage, dammaStage]
    .flatMap(({ lessons }) =>
      lessons.flatMap(({ words, rereadings }) => [...words, ...rereadings]),
    )
    .find((word) => word.text === text)!;

/** Des lettres qu'on confond facilement, l'une à côté de l'autre. */
const neighbours: [LetterId, LetterId][] = [
  ["ta", "tta"],
  ["sin", "sad"],
  ["dal", "dad"],
  ["dhal", "zza"],
  ["kaf", "qaf"],
  ["ha", "hha"],
];

/** L'ordre change à chaque ligne, pour qu'on regarde vraiment le signe. */
const orders: Vowel[][] = [
  ["a", "i", "u"],
  ["u", "a", "i"],
  ["i", "u", "a"],
  ["a", "u", "i"],
  ["i", "a", "u"],
  ["u", "i", "a"],
];

/** Les lettres voisines avec les trois voyelles, courtes ou longues. */
export const mixedVowels = (write: (id: LetterId, vowel: Vowel) => string) =>
  neighbours.flatMap((ids, row) =>
    ids.flatMap((id) => orders[row].map((vowel) => write(id, vowel))),
  );

const denied = word("مَنَعَ", ["il a empêché", "he prevented"], 17, 94);
const gathered = word(
  "فَجُمِعَ",
  ["alors on a réuni", "so they were gathered"],
  26,
  38,
);
const blown = word("وَنُفِخَ", ["et on a soufflé", "and it was blown"], 18, 99);
const created = word("وَخُلِقَ", ["et il a été créé", "and he was created"], 4, 28);

export const reviewStage: Stage = {
  id: "review",
  title: pair(["La révision", "Review"]),
  summary: pair([
    "La fatha, la kasra et la damma mélangées, jusqu'aux mots de six lettres.",
    "The fatha, kasra and damma mixed together, up to six-letter words.",
  ]),
  discover: pair([
    "Les trois voyelles côte à côte",
    "The three vowels side by side",
  ]),
  intro: reviewIntro,
  done: pair([
    "Bravo, tu lis les trois voyelles courtes sans hésiter !",
    "Well done, you read all three short vowels with ease!",
  ]),
  lessons: [
    lesson(["Une voyelle change tout", "One vowel changes everything"], {
      mixed: mixedVowels(syllable),
      contrasts: [
        [known("لَكَ"), known("لَكِ")],
        [known("كَفَرَ"), known("كُفِرَ")],
        [denied, known("مُنِعَ")],
        [known("فَجَمَعَ"), gathered],
        [known("وَنَفَخَ"), blown],
        [known("وَخَلَقَ"), created],
      ],
      words: [
        word("وُضِعَ", ["il a été établi", "it was set up"], 3, 96),
        word("عُفِيَ", ["on lui a pardonné", "he was pardoned"], 2, 178),
        denied,
        gathered,
        blown,
        created,
      ],
    }),
    lesson(["Mots de quatre lettres", "Four-letter words"], {
      words: [
        word("فَلَبِثَ", ["alors il est resté", "so he stayed"], 12, 42),
        word("وَنَسِيَ", ["et il a oublié", "and he forgot"], 18, 57),
        word("نَصَرَهُ", ["il l'a secouru", "he helped him"], 9, 40),
        word("وَيَضَعُ", ["et il enlève", "and he removes"], 7, 157),
        word("وَخَشِيَ", ["et il a craint", "and he feared"], 36, 11),
        word("وَحُشِرَ", ["et on a rassemblé", "and they were assembled"], 27, 17),
        word("قُضِيَتِ", ["elle est terminée", "it is finished"], 62, 10),
        word("وَرَضِيَ", ["et il a agréé", "and he approved"], 20, 109),
      ],
    }),
    lesson(["Mots de cinq et six lettres", "Five- and six-letter words"], {
      words: [
        word("رَزَقَكُمُ", ["il vous a nourris", "he provided for you"], 5, 88),
        word("أَحَدَكُمُ", ["l'un de vous", "one of you"], 2, 180),
        word("نَصَرَكُمُ", ["il vous a secourus", "he helped you"], 3, 123),
        word("وَعَدَكُمُ", ["il vous a promis", "he promised you"], 48, 20),
        word("يَعِظُكُمُ", ["il vous exhorte", "he advises you"], 24, 17),
        word("وَحُمِلَتِ", ["et elle a été soulevée", "and it was lifted"], 69, 14),
        word(
          "وَخَشَعَتِ",
          ["et elles se sont tues", "and they were hushed"],
          20,
          108,
        ),
        word("فَأَخَذَهُمُ", ["alors il les a saisis", "so he seized them"], 3, 11),
      ],
      rereadings: [known("بَلَغَنِيَ")],
    }),
  ],
};
