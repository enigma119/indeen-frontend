export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Un texte traduit dans toutes les langues de l'application. */
export type Localized<T = string> = Record<Locale, T>;

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Choisit la langue à partir de l'en-tête Accept-Language du navigateur. */
export function matchLocale(acceptLanguage: string | null): Locale {
  const preferred = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.trim().split(";");
      const quality = params.find((param) => param.trim().startsWith("q="));
      return {
        language: tag.toLowerCase().split("-")[0],
        quality: quality ? Number(quality.split("=")[1]) : 1,
      };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .find(({ language }) => isLocale(language));

  return (preferred?.language as Locale | undefined) ?? defaultLocale;
}
