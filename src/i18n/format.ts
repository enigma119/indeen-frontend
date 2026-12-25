import type { Locale } from "./config";

/** Remplace {nom} par sa valeur dans un texte traduit. */
export const format = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));

/**
 * En français, « », ? ! : et ; ne doivent jamais se retrouver seuls en début
 * ou en fin de ligne : leur espace devient insécable.
 */
export const typeset = (text: string, locale: Locale) =>
  locale === "fr"
    ? text.replace(/« /g, "«\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1")
    : text;
