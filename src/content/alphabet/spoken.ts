import type { Letter, LetterId } from "./letters";

/** Nom arabe de chaque lettre, avec ses voyelles, pour la voix de l'appareil. */
// prettier-ignore
const spokenNames: Record<LetterId, string> = {
  alif: "أَلِفْ", ba: "بَاءْ", ta: "تَاءْ", tha: "ثَاءْ",
  jim: "جِيمْ", hha: "حَاءْ", kha: "خَاءْ",
  dal: "دَالْ", dhal: "ذَالْ", ra: "رَاءْ", zay: "زَايْ",
  sin: "سِينْ", shin: "شِينْ", sad: "صَادْ", dad: "ضَادْ",
  tta: "طَاءْ", zza: "ظَاءْ", ayn: "عَيْنْ", ghayn: "غَيْنْ",
  fa: "فَاءْ", qaf: "قَافْ", kaf: "كَافْ", lam: "لَامْ",
  mim: "مِيمْ", nun: "نُونْ", ha: "هَاءْ", waw: "وَاوْ", ya: "يَاءْ",
};

const FATHA = "\u064E";

/** Le nom de la lettre, une pause, puis son son avec une fatha. */
export const spokenText = ({ id, char }: Letter) =>
  `${spokenNames[id]}، ${id === "alif" ? "أ" : char}${FATHA}`;
