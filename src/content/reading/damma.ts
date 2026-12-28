import type { LetterId } from "../alphabet/letters";
import { pair, syllable } from "./helpers";
import { dammaIntro } from "./lessons";
import { lesson, withVowel, word, type Stage } from "./stage";

const damma = (...ids: LetterId[]) => withVowel("u", ids);

const first: LetterId[] = ["ba", "ta", "dal", "lam", "mim", "nun", "ha"];

export const dammaStage: Stage = {
  id: "damma",
  title: pair(["La damma", "The damma"]),
  summary: pair([
    "Le son « ou », mélangé à la fatha et à la kasra.",
    "The sound “u”, mixed with the fatha and the kasra.",
  ]),
  discover: pair([
    "La damma sur les 28 lettres",
    "The damma on all 28 letters",
  ]),
  intro: dammaIntro,
  done: pair([
    "Bravo, tu lis des mots avec les trois voyelles courtes !",
    "Well done, you can read words with all three short vowels!",
  ]),
  lessons: [
    // La fatha et la damma s'écrivent toutes les deux au-dessus de la lettre.
    lesson(["Fatha ou damma ?", "Fatha or damma?"], {
      newSyllables: damma(...first),
      pairs: first.map((id) => [syllable(id, "a"), syllable(id, "u")]),
      words: [
        word("هُوَ", ["lui", "he"], 2, 29),
        word("يَدُ", ["la main", "the hand"], 5, 64),
        word("فَهُوَ", ["alors il", "so he"], 2, 184),
        word("مُنِعَ", ["il a été refusé", "it was denied"], 12, 63),
        word("دُعِيَ", ["il a été appelé", "he was called upon"], 40, 12),
        word("يَعِدُ", ["il promet", "he promises"], 35, 40),
        word("غَنَمُ", ["les moutons", "the sheep"], 21, 78),
      ],
    }),
    lesson(["Encore des sons connus", "More familiar sounds"], {
      newSyllables: damma(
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
        word("تَكُ", ["elle est", "it is"], 4, 40),
        word("وُلِدَ", ["il est né", "he was born"], 19, 15),
        word("وُجِدَ", ["il a été trouvé", "it was found"], 12, 75),
        word("أُخَرَ", ["d'autres", "others"], 2, 184),
        word("مَطَرُ", ["la pluie", "the rain"], 26, 173),
        word("كُفِرَ", ["il a été renié", "he was denied"], 54, 14),
      ],
    }),
    lesson(["Les sons difficiles", "The difficult sounds"], {
      newSyllables: damma(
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
        word("كَثُرَ", ["il est nombreux", "it is plentiful"], 4, 7),
        word("ضَعُفَ", ["il est faible", "he is weak"], 22, 73),
        word("عُرِضَ", ["il a été présenté", "it was presented"], 38, 31),
        word("نَرِثُ", ["nous héritons", "we inherit"], 19, 40),
        word("قُدِرَ", ["il a été décrété", "it was decreed"], 54, 12),
      ],
    }),
    lesson(["Mots de trois lettres", "Three-letter words"], {
      words: [
        word("يَصِلُ", ["il parvient", "it reaches"], 6, 136),
        word("أَجِدُ", ["je trouve", "I find"], 6, 145),
        word("يَلِجُ", ["il pénètre", "it goes in"], 34, 2),
        word("أُخِذَ", ["il a été pris", "it was taken"], 8, 70),
        word("قُضِيَ", ["il a été décidé", "it was decided"], 10, 47),
        word("زُبُرِ", ["les livres", "the books"], 26, 196),
      ],
    }),
    lesson(["Mots de quatre et cinq lettres", "Four- and five-letter words"], {
      words: [
        word("رُسُلِكَ", ["tes messagers", "your messengers"], 3, 194),
        word("عُنُقِكَ", ["ton cou", "your neck"], 17, 29),
        word("عُمُرِكَ", ["ta vie", "your life"], 26, 18),
        word("وَيَرِثُ", ["et il hérite", "and he inherits"], 19, 6),
        word("فَقُطِعَ", ["alors il a été coupé", "so it was cut off"], 6, 45),
      ],
      rereadings: [
        word("وَأُخَرَ", ["et d'autres", "and others"], 12, 43),
        word(
          "لَنُبِذَ",
          ["il aurait été rejeté", "he would have been cast out"],
          68,
          49,
        ),
        word("لِنُرِيَكَ", ["pour te montrer", "to show you"], 20, 23),
      ],
    }),
  ],
};
