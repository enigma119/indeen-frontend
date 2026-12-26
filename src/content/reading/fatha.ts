import type { LetterId } from "../alphabet/letters";
import { letterOf, pair, syllable, syllablesOf } from "./helpers";
import { fathaIntro } from "./lessons";
import { lesson, withVowel, word, type Stage } from "./stage";

const fatha = (...ids: LetterId[]) => withVowel("a", ids);

/** Du plus facile au plus difficile pour un francophone ou un anglophone. */
const withNewLetters = [
  // Le Coran n'a presque pas d'autre mot avec ces sept lettres et la fatha.
  lesson(["Les sons faciles", "Easy sounds"], {
    newSyllables: fatha("alif", "ba", "ta", "kaf", "lam", "mim", "nun"),
    words: [
      word("لَكَ", ["pour toi", "for you"], 2, 30),
      word(
        "كَتَبَ",
        ["il a écrit, il a prescrit", "he wrote, he decreed"],
        2,
        187,
      ),
      word("أَكَلَ", ["il a mangé", "he ate"], 5, 3),
    ],
  }),
  lesson(
    [
      "Celles qui ne s'attachent pas, et le Yâ",
      "Letters that do not join, and Ya",
    ],
    {
      newSyllables: fatha("dal", "ra", "zay", "waw", "ya"),
      words: [
        word("تَرَ", ["tu vois", "you see"], 2, 243),
        word("بَدَأَ", ["il a commencé", "he began"], 29, 20),
        word("وَلَكَ", ["et pour toi", "and for you"], 28, 9),
        word("وَزَرَ", ["un refuge", "a refuge"], 75, 11),
      ],
    },
  ),
  lesson(["Encore des sons connus", "More familiar sounds"], {
    newSyllables: fatha("sin", "shin", "fa", "ha", "jim"),
    words: [
      word("سَكَنَ", ["il repose", "it rests"], 6, 13),
      word("وَهَبَ", ["il a donné", "he gave"], 14, 39),
      word("كَفَرَ", ["il a rejeté la foi", "he rejected faith"], 2, 102),
      word("هَلَكَ", ["il est mort", "he died"], 4, 176),
      word("نَفَرَ", ["il est parti en groupe", "he set out in a group"], 9, 122),
    ],
  }),
  lesson(["De nouveaux sons", "New sounds"], {
    newSyllables: fatha("tha", "dhal", "kha", "ghayn", "qaf"),
    words: [
      word("خَلَقَ", ["il a créé", "he created"], 2, 29),
      word("دَخَلَ", ["il est entré", "he entered"], 3, 37),
      word("سَبَقَ", ["il a précédé", "it came before"], 8, 68),
      word("غَفَرَ", ["il a pardonné", "he forgave"], 36, 27),
      word("مَثَلَ", ["l'exemple", "the example"], 3, 59),
    ],
  }),
  lesson(["Le milieu de la gorge", "The middle of the throat"], {
    newSyllables: fatha("hha", "ayn"),
    words: [
      word("مَعَ", ["avec", "with"], 2, 43),
      word("جَعَلَ", ["il a fait", "he made"], 2, 22),
      word("فَتَحَ", ["il a ouvert", "he opened"], 2, 76),
      word("جَمَعَ", ["il a amassé", "he gathered"], 104, 2),
      word("رَجَعَ", ["il est revenu", "he returned"], 7, 150),
    ],
  }),
  lesson(["Les autres lettres lourdes", "The other heavy letters"], {
    newSyllables: fatha("sad", "dad", "tta", "zza"),
    words: [
      word("صَدَقَ", ["il a dit vrai", "he told the truth"], 3, 95),
      word("فَطَرَ", ["il a créé", "he brought into being"], 6, 79),
      word("تَضَعَ", ["elle dépose", "it lays down"], 47, 4),
      word("بَطَنَ", ["il est caché", "it is hidden"], 6, 151),
      word("نَكَصَ", ["il a reculé", "he turned back"], 8, 48),
    ],
  }),
];

/** Les lettres les plus difficiles à distinguer de leur voisine. */
const HARD: LetterId[] = ["sad", "dad", "tta", "zza", "hha", "qaf"];

const allWords = withNewLetters.flatMap(({ words }) => words);

const pairs: [LetterId, LetterId][] = [
  ["sin", "sad"],
  ["ta", "tta"],
  ["dal", "dad"],
  ["dhal", "zza"],
  ["ha", "hha"],
  ["kaf", "qaf"],
];

export const fathaStage: Stage = {
  id: "fatha",
  title: pair(["La fatha", "The fatha"]),
  summary: pair([
    "Le son « a », de la première lettre aux mots de quatre lettres.",
    "The sound “a”, from the first letter to four-letter words.",
  ]),
  discover: pair([
    "La fatha sur les 28 lettres",
    "The fatha on all 28 letters",
  ]),
  intro: fathaIntro,
  done: pair([
    "Bravo, tu lis des mots de quatre lettres avec la fatha !",
    "Well done, you can read four-letter words with the fatha!",
  ]),
  lessons: [
    ...withNewLetters,
    lesson(["Ne pas confondre", "Do not mix them up"], {
      pairs: pairs.map(([light, other]) => [
        syllable(light, "a"),
        syllable(other, "a"),
      ]),
      rereadings: allWords.filter(({ text }) =>
        syllablesOf(text).some((part) => HARD.includes(letterOf(part).id)),
      ),
    }),
    lesson(["Mots de trois lettres", "Three-letter words"], {
      // Un mot sur trois, en trois passages : les leçons se mélangent.
      rereadings: [0, 1, 2]
        .flatMap((start) => allWords.filter((_, index) => index % 3 === start))
        .filter(({ text }) => syllablesOf(text).length === 3),
    }),
    lesson(["Mots de quatre lettres", "Four-letter words"], {
      words: [
        word("وَخَلَقَ", ["et il a créé", "and he created"], 4, 1),
        word("وَجَعَلَ", ["et il a fait", "and he made"], 5, 60),
        word("وَدَخَلَ", ["et il est entré", "and he entered"], 12, 36),
        word("فَغَفَرَ", ["alors il a pardonné", "so he forgave"], 28, 16),
        word("مَنَعَكَ", ["il t'a empêché", "he prevented you"], 7, 12),
        word("ظَلَمَكَ", ["il t'a fait du tort", "he wronged you"], 38, 24),
      ],
      rereadings: [
        word("خَلَقَكَ", ["il t'a créé", "he created you"], 18, 37),
        word("وَنَفَخَ", ["et il a insufflé", "and he breathed"], 32, 9),
        word("فَجَمَعَ", ["puis il a réuni", "then he gathered"], 20, 60),
        word("وَبَدَأَ", ["et il a commencé", "and he began"], 32, 7),
        word("فَوَهَبَ", ["puis il a donné", "then he gave"], 26, 21),
        word("وَنَذَرَ", ["et que nous laissions", "and that we leave"], 7, 70),
        word("فَرَجَعَ", ["puis il est revenu", "then he returned"], 20, 86),
        word(
          "وَكَفَرَ",
          ["et il a rejeté la foi", "and he rejected faith"],
          88,
          23,
        ),
      ],
    }),
  ],
};
