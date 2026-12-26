import type { Localized } from "@/i18n/config";
import glyphs from "../glyphs/reading.json";
import type { GlyphWord } from "../lessons/types";

export type GlyphId = keyof typeof glyphs;

export type Text = [fr: string, en: string];

export const pair = ([fr, en]: Text): Localized => ({ fr, en });

/** Les lectures s'écrivent avec « u » : en français, ce son s'écrit « ou ». */
export const sound = (reading: string): Localized => ({
  fr: reading.replaceAll("u", "ou").replaceAll("sh", "ch"),
  en: reading,
});

export const glyphOf = (id: GlyphId) => glyphs[id] as GlyphWord;
