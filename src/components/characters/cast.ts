import type { PersonLook } from "./person";

/** La petite troupe de Brother in Deen. Aucun ne représente une personne réelle. */
export const cast = {
  bigBrother: {
    skin: "#8a5a3c",
    garment: ["#ffc24b", "#e9a329"],
    headwear: "kufi",
    head: ["#ffffff", "#d5e2f0"],
    beard: "#231815",
  },
  father: {
    skin: "#c98f65",
    garment: ["#e8eef6", "#c3d1e2"],
    headwear: "kufi",
    head: ["#1c7f7a", "#125f5b"],
    beard: "#3a2519",
  },
  mother: {
    skin: "#a66f49",
    garment: ["#3f63a8", "#2f4d87"],
    headwear: "hijab",
    head: ["#f2977c", "#d97659"],
  },
  girl: {
    skin: "#e0ac83",
    garment: ["#f2977c", "#d97659"],
    headwear: "hijab",
    head: ["#8fd3c8", "#66b5aa"],
  },
  boy: {
    skin: "#6e452e",
    garment: ["#52a79f", "#3b8a83"],
    headwear: "hair",
    head: ["#211613", "#211613"],
    hair: "#211613",
  },
  teacher: {
    skin: "#b57f57",
    garment: ["#ffffff", "#d5e2f0"],
    headwear: "kufi",
    head: ["#143765", "#0d2748"],
    beard: "#b9bfc7",
  },
} satisfies Record<string, PersonLook>;

export type CharacterName = keyof typeof cast;
