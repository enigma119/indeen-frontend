import type { Localized } from "@/i18n/config";
import words from "../glyphs/alphabet.json";
import type { GlyphWord } from "../lessons/types";

/** Endroit où naît le son, du fond de la gorge jusqu'aux lèvres. */
export const zones = [
  "deepThroat",
  "midThroat",
  "topThroat",
  "tongueBack",
  "tongueMiddle",
  "tongueSide",
  "tongueTip",
  "tongueTeeth",
  "betweenTeeth",
  "lips",
] as const;
export type Zone = (typeof zones)[number];

export type LetterId = keyof typeof words;

export type Letter = {
  id: LetterId;
  char: string;
  name: Localized;
  zone: Zone;
  /** Lettre emphatique : le fond de la langue se lève et le son s'épaissit. */
  heavy: boolean;
  /** Ces lettres ne se lient jamais à la lettre suivante. */
  joinsNext: boolean;
  sound: Localized;
  word: { glyph: GlyphWord; reading: Localized; translation: Localized };
};

const HEAVY = "خصضطظغق";
const NEVER_JOINS_NEXT = "ادذرزو";

type Text = [fr: string, en: string];

const pair = ([fr, en]: Text): Localized => ({ fr, en });

const letter = (
  id: LetterId,
  char: string,
  zone: Zone,
  name: Text,
  sound: Text,
  reading: Text,
  translation: Text,
): Letter => ({
  id,
  char,
  zone,
  name: pair(name),
  sound: pair(sound),
  heavy: HEAVY.includes(char),
  joinsNext: !NEVER_JOINS_NEXT.includes(char),
  word: {
    glyph: words[id] as GlyphWord,
    reading: pair(reading),
    translation: pair(translation),
  },
});

// prettier-ignore
export const letters: Letter[] = [
  letter("alif", "ا", "deepThroat", ["Alif", "Alif"],
    ["L'Alif porte souvent la hamza (ء), un petit arrêt net au fond de la gorge, juste avant la voyelle. Il sert aussi à allonger le son « a ».",
     "Alif often carries the hamza (ء), a small clean stop deep in the throat, right before the vowel. It also stretches the “a” sound."],
    ["ahad", "ahad"], ["un, unique", "one"]),
  letter("ba", "ب", "lips", ["Bâ", "Ba"],
    ["Comme le B de « bateau ». Son repère : un point en dessous.", "Like the B in “boat”. Its sign: one dot below."],
    ["bayt", "bayt"], ["une maison", "a house"]),
  letter("ta", "ت", "tongueTip", ["Tâ", "Ta"],
    ["Un T léger, comme dans « tapis ». Son repère : deux points au-dessus.", "A light T, with your tongue right behind the top teeth. Its sign: two dots above."],
    ["tîn", "teen"], ["des figues", "figs"]),
  letter("tha", "ث", "betweenTeeth", ["Thâ", "Tha"],
    ["Comme le « th » anglais de « think ». Le bout de la langue passe à peine entre les dents. Ce n'est pas un S.", "Like the “th” in “think”. The tip of the tongue just slips between the teeth."],
    ["thamar", "thamar"], ["des fruits", "fruit"]),
  letter("jim", "ج", "tongueMiddle", ["Jîm", "Jeem"],
    ["Comme le « dj » de « Djibouti ». Son repère : un point dans le ventre de la lettre.", "Like the J in “jam”. Its sign: one dot in the belly of the letter."],
    ["jabal", "jabal"], ["une montagne", "a mountain"]),
  letter("hha", "ح", "midThroat", ["Ḥâ", "Ḥa"],
    ["Un souffle serré au milieu de la gorge, sans voix. Pense à la buée que tu fais sur une vitre, mais plus fort.", "A tight breath from the middle of the throat, with no voice. Think of fogging up a window, only stronger."],
    ["ḥamd", "ḥamd"], ["la louange", "praise"]),
  letter("kha", "خ", "topThroat", ["Khâ", "Kha"],
    ["Un frottement en haut de la gorge, comme le J espagnol de « jota ». Le son est épais.", "A rough sound at the top of the throat, like the “ch” in the Scottish “loch”. The sound is thick."],
    ["khayr", "khayr"], ["le bien", "good"]),
  letter("dal", "د", "tongueTip", ["Dâl", "Dal"],
    ["Comme le D de « datte ».", "Like a D, with your tongue right behind the top teeth."],
    ["dîn", "deen"], ["la religion", "religion"]),
  letter("dhal", "ذ", "betweenTeeth", ["Dhâl", "Dhal"],
    ["Comme le « th » anglais de « this ». Le bout de la langue passe à peine entre les dents. Ce n'est pas un Z.", "Like the “th” in “this”. The tip of the tongue just slips between the teeth."],
    ["dhikr", "dhikr"], ["le rappel", "remembrance"]),
  letter("ra", "ر", "tongueTip", ["Râ", "Ra"],
    ["Un R roulé du bout de la langue, comme en espagnol. Ce n'est pas le R français, qui vient de la gorge. Il est épais avec les sons « a » et « ou », et fin avec le son « i ».", "A tapped R, with the tip of the tongue, as in Spanish “pero”. It is not the English R. It is thick with the sounds “a” and “u”, and thin with “i”."],
    ["rabb", "rabb"], ["un seigneur", "a lord"]),
  letter("zay", "ز", "tongueTeeth", ["Zây", "Zay"],
    ["Comme le Z de « zéro ».", "Like the Z in “zero”."],
    ["zaytûn", "zaytoon"], ["des olives", "olives"]),
  letter("sin", "س", "tongueTeeth", ["Sîn", "Seen"],
    ["Comme le S de « soleil ». Il ne devient jamais un Z.", "Like the S in “sun”. It never turns into a Z."],
    ["samâ'", "samaa'"], ["le ciel", "the sky"]),
  letter("shin", "ش", "tongueMiddle", ["Chîn", "Sheen"],
    ["Comme le « ch » de « chat ». Son repère : trois points au-dessus.", "Like the “sh” in “ship”. Its sign: three dots above."],
    ["chams", "shams"], ["un soleil", "a sun"]),
  letter("sad", "ص", "tongueTeeth", ["Ṣâd", "Ṣad"],
    ["Un S lourd. Le fond de la langue se lève et la bouche se remplit : le son devient plus épais.", "A heavy S. The back of the tongue rises and the mouth fills up: the sound gets thicker."],
    ["ṣabr", "ṣabr"], ["la patience", "patience"]),
  letter("dad", "ض", "tongueSide", ["Ḍâd", "Ḍad"],
    ["Un son lourd, très particulier à l'arabe. Le côté de la langue appuie contre les molaires du haut.", "A heavy sound that is very particular to Arabic. The side of the tongue presses against the upper molars."],
    ["arḍ", "arḍ"], ["la terre", "the earth"]),
  letter("tta", "ط", "tongueTip", ["Ṭâ", "Ṭa"],
    ["Un T lourd. La langue se place comme pour ت, mais son fond se lève.", "A heavy T. The tongue sits as it does for ت, but the back of it rises."],
    ["ṣirâṭ", "ṣiraaṭ"], ["un chemin", "a path"]),
  letter("zza", "ظ", "betweenTeeth", ["Ẓâ", "Ẓa"],
    ["La version lourde de ذ : la langue entre les dents, avec le fond de la langue levé.", "The heavy version of ذ: tongue between the teeth, with the back of the tongue raised."],
    ["ẓill", "ẓill"], ["une ombre", "shade"]),
  letter("ayn", "ع", "midThroat", ["ʿAyn", "ʿAyn"],
    ["Ce son n'existe pas en français. Le milieu de la gorge se resserre pendant que la voix passe.", "This sound does not exist in English. The middle of the throat tightens while the voice passes through."],
    ["ʿilm", "ʿilm"], ["le savoir", "knowledge"]),
  letter("ghayn", "غ", "topThroat", ["Ghayn", "Ghayn"],
    ["Proche du R français, comme un léger gargarisme en haut de la gorge. Le son est épais.", "Like a light gargle at the top of the throat, close to a French R. The sound is thick."],
    ["ghayb", "ghayb"], ["l'invisible", "the unseen"]),
  letter("fa", "ف", "lips", ["Fâ", "Fa"],
    ["Comme le F de « farine » : les dents du haut touchent la lèvre du bas.", "Like the F in “fish”: the top teeth touch the lower lip."],
    ["fajr", "fajr"], ["l'aube", "dawn"]),
  letter("qaf", "ق", "tongueBack", ["Qâf", "Qaf"],
    ["Un K beaucoup plus profond. Le fond de la langue touche le palais mou, près de la luette.", "A much deeper K. The very back of the tongue touches the soft palate, near the uvula."],
    ["qalb", "qalb"], ["un cœur", "a heart"]),
  letter("kaf", "ك", "tongueBack", ["Kâf", "Kaf"],
    ["Comme le K de « kiwi », un peu plus en avant que ق.", "Like the K in “kite”, a little further forward than ق."],
    ["kitâb", "kitaab"], ["un livre", "a book"]),
  letter("lam", "ل", "tongueSide", ["Lâm", "Lam"],
    ["Comme le L de « lune ». La langue reste légère.", "Like the L in “light”, at the start of a word. Keep the tongue light."],
    ["layl", "layl"], ["la nuit", "night"]),
  letter("mim", "م", "lips", ["Mîm", "Meem"],
    ["Comme le M de « maman », les deux lèvres fermées.", "Like the M in “moon”, with both lips closed."],
    ["mâ'", "maa'"], ["de l'eau", "water"]),
  letter("nun", "ن", "tongueTip", ["Nûn", "Noon"],
    ["Comme le N de « nuit ». Son repère : un point au-dessus.", "Like the N in “night”. Its sign: one dot above."],
    ["nûr", "noor"], ["une lumière", "a light"]),
  letter("ha", "ه", "deepThroat", ["Hâ", "Ha"],
    ["Un souffle léger, comme le H anglais de « hello ». Il vient du fond de la gorge et on doit l'entendre.", "A light breath, like the H in “hello”. It comes from deep in the throat."],
    ["nahar", "nahar"], ["une rivière", "a river"]),
  letter("waw", "و", "lips", ["Wâw", "Waw"],
    ["Comme le « ou » de « oui », les lèvres arrondies. Il sert aussi à allonger le son « ou ».", "Like the W in “water”, with rounded lips. It also stretches the “oo” sound."],
    ["yawm", "yawm"], ["un jour", "a day"]),
  letter("ya", "ي", "tongueMiddle", ["Yâ", "Ya"],
    ["Comme le Y de « yaourt ». Il sert aussi à allonger le son « i ».", "Like the Y in “yes”. It also stretches the “ee” sound."],
    ["yad", "yad"], ["une main", "a hand"]),
];

/** De petits groupes, dans l'ordre de l'alphabet, avec des formes proches. */
export const groups: LetterId[][] = [
  ["alif", "ba", "ta", "tha"],
  ["jim", "hha", "kha"],
  ["dal", "dhal", "ra", "zay"],
  ["sin", "shin", "sad", "dad"],
  ["tta", "zza", "ayn", "ghayn"],
  ["fa", "qaf", "kaf", "lam"],
  ["mim", "nun", "ha", "waw", "ya"],
];

export const getLetter = (id: string) =>
  letters.find((candidate) => candidate.id === id);

export const lettersOf = (group: LetterId[]) =>
  letters.filter(({ id }) => group.includes(id));
