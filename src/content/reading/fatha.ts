import type { Localized } from "@/i18n/config";
import type { LetterId } from "../alphabet/letters";
import { lettersIn, pair, type Text } from "./helpers";

export type ReadingWord = {
  letters: LetterId[];
  text: string;
  translation: Localized;
  surah: number;
  verse: number;
};

export type FathaLesson = {
  title: Localized;
  /** Les lettres qui arrivent dans cette leçon. */
  newLetters: LetterId[];
  /** Des sons voisins à ne pas confondre : le léger, puis l'autre. */
  pairs: [LetterId, LetterId][];
  /** Construits lettre par lettre, puis lus en entier. */
  words: ReadingWord[];
  /** Lus en entier, sans construction. */
  rereadings: ReadingWord[];
};

const word = (
  text: string,
  translation: Text,
  surah: number,
  verse: number,
): ReadingWord => ({
  letters: lettersIn(text),
  text,
  translation: pair(translation),
  surah,
  verse,
});

const lesson = (title: Text, content: Partial<FathaLesson>): FathaLesson => ({
  title: pair(title),
  newLetters: [],
  pairs: [],
  words: [],
  rereadings: [],
  ...content,
});

/** Du plus facile au plus difficile pour un francophone ou un anglophone. */
const withNewLetters = [
  lesson(["Les sons faciles", "Easy sounds"], {
    newLetters: ["alif", "ba", "ta", "kaf", "lam", "mim", "nun"],
    words: [
      word("لَكَ", ["pour toi", "for you"], 2, 30),
      word(
        "كَتَبَ",
        ["il a écrit, il a prescrit", "he wrote, he decreed"],
        2,
        187,
      ),
      word("أَكَلَ", ["il a mangé", "he ate"], 5, 3),
      word("كَتَمَ", ["il a caché", "he hid"], 2, 140),
    ],
  }),
  lesson(
    [
      "Celles qui ne s'attachent pas, et le Yâ",
      "Letters that do not join, and Ya",
    ],
    {
      newLetters: ["dal", "ra", "zay", "waw", "ya"],
      words: [
        word("أَمَرَ", ["il a ordonné", "he commanded"], 2, 27),
        word("تَرَكَ", ["il a laissé", "he left behind"], 2, 180),
        word("نَزَلَ", ["il est descendu", "he came down"], 17, 105),
        word("وَرَدَ", ["il est arrivé à", "he arrived at"], 28, 23),
        word("بَدَأَ", ["il a commencé", "he began"], 29, 20),
      ],
    },
  ),
  lesson(["Encore des sons connus", "More familiar sounds"], {
    newLetters: ["sin", "shin", "fa", "ha", "jim"],
    words: [
      word("وَجَدَ", ["il a trouvé", "he found"], 3, 37),
      word("كَسَبَ", ["il a acquis", "he earned"], 2, 81),
      word("شَكَرَ", ["il a remercié", "he gave thanks"], 27, 40),
      word("كَفَرَ", ["il a rejeté la foi", "he rejected faith"], 2, 102),
      word("سَأَلَ", ["il a demandé", "he asked"], 70, 1),
    ],
  }),
  lesson(["De nouveaux sons", "New sounds"], {
    newLetters: ["tha", "dhal", "kha", "ghayn", "qaf"],
    words: [
      word("خَلَقَ", ["il a créé", "he created"], 2, 29),
      word("أَخَذَ", ["il a pris", "he took"], 3, 81),
      word("بَلَغَ", ["il a atteint", "he reached"], 6, 19),
      word("ذَهَبَ", ["il est parti", "he went away"], 2, 17),
      word("دَخَلَ", ["il est entré", "he entered"], 3, 37),
    ],
  }),
  lesson(["Le milieu de la gorge", "The middle of the throat"], {
    newLetters: ["hha", "ayn"],
    words: [
      word("مَعَ", ["avec", "with"], 2, 43),
      word("جَعَلَ", ["il a fait", "he made"], 2, 22),
      word("فَتَحَ", ["il a ouvert", "he opened"], 2, 76),
      word("وَعَدَ", ["il a promis", "he promised"], 4, 95),
      word("رَفَعَ", ["il a élevé", "he raised"], 13, 2),
    ],
  }),
  lesson(["Les autres lettres lourdes", "The other heavy letters"], {
    newLetters: ["sad", "dad", "tta", "zza"],
    words: [
      word(
        "ضَرَبَ",
        ["il a frappé, il a cité", "he struck, he set forth"],
        14,
        24,
      ),
      word("صَدَقَ", ["il a dit vrai", "he told the truth"], 3, 95),
      word("ظَهَرَ", ["il est apparu", "he appeared"], 6, 151),
      word("صَبَرَ", ["il a patienté", "he was patient"], 42, 43),
      word("ظَلَمَ", ["il a été injuste", "he did wrong"], 2, 231),
    ],
  }),
];

/** Les lettres les plus difficiles à distinguer de leur voisine. */
const HARD: LetterId[] = ["sad", "dad", "tta", "zza", "hha", "qaf"];

const allWords = withNewLetters.flatMap(({ words }) => words);

export const fathaLessons: FathaLesson[] = [
  ...withNewLetters,
  lesson(["Ne pas confondre", "Do not mix them up"], {
    pairs: [
      ["sin", "sad"],
      ["ta", "tta"],
      ["dal", "dad"],
      ["dhal", "zza"],
      ["ha", "hha"],
      ["kaf", "qaf"],
    ],
    rereadings: allWords.filter(({ letters }) =>
      letters.some((id) => HARD.includes(id)),
    ),
  }),
  lesson(["Mots de trois lettres", "Three-letter words"], {
    // Un mot sur trois, en trois passages : les leçons se mélangent.
    rereadings: [0, 1, 2]
      .flatMap((start) => allWords.filter((_, index) => index % 3 === start))
      .filter(({ letters }) => letters.length === 3),
  }),
  lesson(["Mots de quatre lettres", "Four-letter words"], {
    words: [
      word("وَخَلَقَ", ["et il a créé", "and he created"], 4, 1),
      word("وَجَعَلَ", ["et il a fait", "and he made"], 5, 60),
      word("فَسَجَدَ", ["puis il s'est prosterné", "then he bowed down"], 15, 30),
      word("وَرَفَعَ", ["et il a élevé", "and he raised"], 2, 253),
      word("فَخَرَجَ", ["puis il est sorti", "then he went out"], 19, 11),
      word("وَأَخَذَ", ["et il a pris", "and he took"], 7, 150),
    ],
    rereadings: [
      word("وَمَكَرَ", ["et il a rusé", "and he plotted"], 3, 54),
      word("وَذَكَرَ", ["et il a évoqué", "and he remembered"], 33, 21),
      word("سَأَلَكَ", ["il t'a demandé", "he asked you"], 2, 186),
      word("وَجَمَعَ", ["et il a amassé", "and he gathered"], 70, 18),
      word("خَلَقَكَ", ["il t'a créé", "he created you"], 18, 37),
      word("وَضَرَبَ", ["et il a cité", "and he set forth"], 16, 76),
      word("وَوَجَدَ", ["et il a trouvé", "and he found"], 18, 86),
      word("وَوَضَعَ", ["et il a posé", "and he set down"], 55, 7),
    ],
  }),
];
