import type { ReadingWord } from "@/content/reading/fatha";
import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";

type Props = { word: ReadingWord; locale: Locale; source: string };

export function WordMeaning({ word, locale, source }: Props) {
  return (
    <p className="text-center text-lg">
      {word.translation[locale]}
      <span className="block text-base text-ink/70">
        {format(source, { surah: word.surah, verse: word.verse })}
      </span>
    </p>
  );
}
