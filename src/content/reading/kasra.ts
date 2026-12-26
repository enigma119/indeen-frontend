import type { LetterId } from "../alphabet/letters";
import { pair, syllable } from "./helpers";
import { kasraIntro } from "./lessons";
import { lesson, withVowel, word, type Stage } from "./stage";

const kasra = (...ids: LetterId[]) => withVowel("i", ids);

const first: LetterId[] = ["ba", "ta", "dal", "lam", "mim", "nun", "ha"];

export const kasraStage: Stage = {
  id: "kasra",
  title: pair(["La kasra", "The kasra"]),
  summary: pair([
    "Le son « i », mélangé à la fatha dans les mêmes mots.",
    "The sound “i”, mixed with the fatha in the same words.",
  ]),
  discover: pair([
    "La kasra sur les 28 lettres",
    "The kasra on all 28 letters",
  ]),
  intro: kasraIntro,
  done: pair([
    "Bravo, tu lis des mots qui mélangent la fatha et la kasra !",
    "Well done, you can read words that mix the fatha and the kasra!",
  ]),
  lessons: [
    lesson(["Fatha ou kasra ?", "Fatha or kasra?"], {
      newSyllables: kasra(...first),
      pairs: first.map((id) => [syllable(id, "a"), syllable(id, "i")]),
      words: [
        word("لِمَ", ["pourquoi", "why"], 3, 65),
        word("بِكَ", ["par toi", "by you"], 3, 36),
        word("هِيَ", ["elle", "she, it"], 2, 68),
        word("لِيَ", ["à moi", "to me"], 14, 22),
        word("وَهِيَ", ["et elle", "and it"], 2, 259),
        word("عَمِلَ", ["il a fait, il a agi", "he did"], 6, 54),
        word("سَمِعَ", ["il a entendu", "he heard"], 3, 181),
      ],
    }),
    lesson(["Encore des sons connus", "More familiar sounds"], {
      newSyllables: kasra(
        "alif",
        "jim",
        "ra",
        "zay",
        "sin",
        "shin",
        "fa",
        "kaf",
        "waw",
        "ya",
      ),
      words: [
        word("لَكِ", ["pour toi (à une femme)", "for you (to a woman)"], 3, 37),
        word("وَوَرِثَ", ["et il a hérité", "and he inherited"], 27, 16),
        word("فَفَزِعَ", ["alors il est effrayé", "then he is terrified"], 27, 87),
        word("لَنَفِدَ", ["elle serait épuisée", "it would run out"], 18, 109),
      ],
    }),
    lesson(["Les sons difficiles", "The difficult sounds"], {
      newSyllables: kasra(
        "tha",
        "dhal",
        "kha",
        "ghayn",
        "qaf",
        "hha",
        "ayn",
        "sad",
        "dad",
        "tta",
        "zza",
      ),
      words: [
        word("شِيَعِ", ["des groupes", "groups"], 15, 10),
        word("وَرَقِ", ["des feuilles", "leaves"], 7, 22),
        word(
          "فَصَعِقَ",
          ["alors il est foudroyé", "then he is struck down"],
          39,
          68,
        ),
        word("بِعِصَمِ", ["aux liens", "to the bonds"], 60, 10),
      ],
    }),
    lesson(["Mots de trois lettres", "Three-letter words"], {
      words: [
        word("تَبِعَ", ["il a suivi", "he followed"], 2, 38),
        word("بِيَدِ", ["dans la main", "in the hand"], 3, 73),
        word("عَمَلِ", ["l'œuvre", "the work"], 5, 90),
        word("يَلِجَ", ["qu'il entre", "that it enters"], 7, 40),
        word("عَمِيَ", ["il est resté aveugle", "he was blind"], 6, 104),
        word("فَهِيَ", ["alors elle", "so it"], 2, 74),
      ],
    }),
    lesson(["Mots de quatre et cinq lettres", "Four- and five-letter words"], {
      words: [
        word("وَعَمِلَ", ["et il a fait", "and he did"], 2, 62),
        word("بِيَدِكَ", ["dans ta main", "in your hand"], 3, 26),
        word("بِيَدِهِ", ["dans sa main", "in his hand"], 67, 1),
        word("لِأَهَبَ", ["pour que je donne", "so that I give"], 19, 19),
        word("لِيَذَرَ", ["pour laisser", "to leave"], 3, 179),
      ],
      rereadings: [
        word("بَلَغَنِيَ", ["il m'a atteint", "it has reached me"], 3, 40),
        word("وَرَجِلِكَ", ["et ton infanterie", "and your foot soldiers"], 17, 64),
      ],
    }),
  ],
};
