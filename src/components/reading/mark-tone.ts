import type { GlyphSign } from "@/content/lessons/types";

/** Les voyelles et le soukoun ressortent : c'est eux qu'on apprend ici. */
export const markTone = ({ kind }: GlyphSign) =>
  kind === "mark" ? "vowel" : "ink";
