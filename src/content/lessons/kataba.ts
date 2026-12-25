import bataka from "../glyphs/bataka.json";
import kataba from "../glyphs/kataba.json";
import kitab from "../glyphs/kitab.json";
import type { GlyphWord, Lesson } from "./types";

export const katabaLesson: Lesson = {
  slug: "kataba",
  word: kataba as GlyphWord,
  reading: "kataba",
  challenge: {
    adults: {
      fr: "Ce mot a trois lettres, et il ouvre toute une famille de mots. Es-tu capable de le lire ?",
      en: "This word has three letters, and it opens a whole family of words. Can you read it?",
    },
    kids: {
      fr: "Regarde ce mot. Il cache un secret ! On le lit ensemble ?",
      en: "Look at this word. It hides a secret! Shall we read it together?",
    },
  },
  letters: [
    {
      char: "ك",
      name: { fr: "Kâf", en: "Kaf" },
      syllable: "كَ",
      reading: "ka",
      line: {
        adults: {
          fr: "On commence à droite. Voici le Kâf : c'est le K que tu connais. Seul, il a la forme de la case. Au début d'un mot, il s'étire pour rejoindre la lettre suivante.",
          en: "We start on the right. This is Kaf: the K you already know. On its own it looks like the one in the box. At the start of a word it stretches to reach the next letter.",
        },
        kids: {
          fr: "On commence à droite ! Voici Kâf. Il dit « k ».",
          en: "We start on the right! This is Kaf. It says “k”.",
        },
      },
    },
    {
      char: "ت",
      name: { fr: "Tâ", en: "Ta" },
      syllable: "تَ",
      reading: "ta",
      line: {
        adults: {
          fr: "Ensuite le Tâ, un T léger. La langue touche juste derrière les dents du haut. Son repère : deux points au-dessus.",
          en: "Next is Ta, a light T. Put your tongue right behind your top teeth, a little further forward than in English. Its sign: two dots above.",
        },
        kids: {
          fr: "Voici Tâ. Il a deux points sur la tête. Il dit « t ».",
          en: "This is Ta. It has two dots on its head. It says “t”.",
        },
      },
    },
    {
      char: "ب",
      name: { fr: "Bâ", en: "Ba" },
      syllable: "بَ",
      reading: "ba",
      line: {
        adults: {
          fr: "Et le Bâ, un B. Il ressemble beaucoup au Tâ : ce sont les points qui les distinguent. Le Bâ n'en a qu'un, en dessous.",
          en: "And Ba, a B. It looks a lot like Ta: the dots tell them apart. Ba has only one, underneath.",
        },
        kids: {
          fr: "Voici Bâ. Son point est sous ses pieds. Il dit « b ».",
          en: "This is Ba. Its dot is under its feet. It says “b”.",
        },
      },
    },
  ],
  vowels: {
    adults: {
      fr: "Maintenant, regarde au-dessus de chaque lettre : le même petit trait. C'est la fatha, elle fait « a ». Donc K devient « ka ». Touche chaque lettre pour la lire.",
      en: "Now look above each letter: the same small stroke. This is the fatha, a short “a” close to the one in “cat”. So K becomes “ka”. Tap each letter to read it.",
    },
    kids: {
      fr: "Tu vois le petit trait au-dessus ? Il fait « a ». Touche les lettres !",
      en: "See the little line on top? It says “a”. Tap the letters!",
    },
  },
  find: {
    line: {
      adults: {
        fr: "Regarde bien les points. Laquelle se lit « ta » ?",
        en: "Look closely at the dots. Which one reads “ta”?",
      },
      kids: {
        fr: "Où se cache « ta » ? Compte les points !",
        en: "Where is “ta” hiding? Count the dots!",
      },
    },
    answer: "تَ",
    options: ["بَ", "كَ", "تَ", "نَ"],
  },
  assemble: {
    adults: {
      fr: "À toi de reconstruire le mot. Touche les lettres dans l'ordre de lecture, en commençant par la droite : « ka », « ta », « ba ».",
      en: "Your turn to rebuild the word. Tap the letters in reading order, starting on the right: “ka”, “ta”, “ba”.",
    },
    kids: {
      fr: "Le mot est tout mélangé ! Remets « ka », « ta », « ba » dans l'ordre.",
      en: "The word is all mixed up! Put “ka”, “ta”, “ba” back in order.",
    },
  },
  read: {
    adults: {
      fr: "Lis le mot entier, à voix haute. Tu as trois secondes avant la réponse. Et si tu hésites, c'est normal : tu viens de l'apprendre.",
      en: "Read the whole word out loud. You have three seconds before the answer. If you hesitate, that is normal: you only just learned it.",
    },
    kids: {
      fr: "Lis tout le mot, bien fort ! Prêt ?",
      en: "Read the whole word, nice and loud! Ready?",
    },
  },
  mix: {
    word: bataka as GlyphWord,
    line: {
      adults: {
        fr: "Dernier défi : les mêmes lettres, dans un autre ordre. Commence à droite. Que lis-tu ?",
        en: "Last challenge: the same letters in another order. Start on the right. What do you read?",
      },
      kids: {
        fr: "Les lettres ont changé de place ! Que lis-tu ?",
        en: "The letters have swapped places! What do you read?",
      },
    },
    answer: "bataka",
    options: ["kataba", "bataka", "tabaka"],
  },
  meaning: {
    line: {
      adults: {
        fr: "Kataba, c'est « il a écrit ». Et le livre, en arabe ? Kitâb. Tu retrouves les mêmes lettres : K, T, B. En arabe, une famille de mots partage souvent trois lettres.",
        en: "Kataba means “he wrote”. And the word for book? Kitab. You can spot the same letters: K, T, B. In Arabic, a family of words often shares three letters.",
      },
      kids: {
        fr: "Voilà le secret ! Kataba, c'est « il a écrit ». Et kitâb, c'est « un livre ». Ils ont les mêmes lettres !",
        en: "Here is the secret! Kataba means “he wrote”. And kitab means “a book”. They share the same letters!",
      },
    },
    translation: { fr: "il a écrit", en: "he wrote" },
    relative: {
      word: kitab as GlyphWord,
      reading: { fr: "kitâb", en: "kitab" },
      translation: { fr: "un livre", en: "a book" },
    },
    sharedLetters: [0, 1, 3],
    source: {
      fr: "Dans le Coran : sourate Al-Hashr, verset 3. Le mot y a le sens de « a prescrit ».",
      en: "In the Quran: Surah Al-Hashr, verse 3. There it means “has decreed”.",
    },
  },
  done: {
    adults: {
      fr: "Tu as lu un mot du Coran, lettre par lettre. Reviens demain et relis-le avant de passer au suivant.",
      en: "You read a word from the Quran, letter by letter. Come back tomorrow and read it again before the next one.",
    },
    kids: {
      fr: "Bravo ! Tu as lu un mot du Coran. Va le lire à quelqu'un que tu aimes !",
      en: "Well done! You read a word from the Quran. Go and read it to someone you love!",
    },
  },
};
