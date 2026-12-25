import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import type { LessonLetter } from "@/content/lessons/types";

type Props = {
  letters: LessonLetter[];
  locale: Locale;
  /** Nombre de cases déjà remplies, en partant de la droite. */
  filled: number;
  withVowels?: boolean;
  activeLetter: number | null;
  slotLabel: string;
  onLetter?: (letterIndex: number) => void;
};

/** Les lettres du mot, une par case, dans le sens de la lecture arabe. */
export function LetterSlots({
  letters,
  locale,
  filled,
  withVowels = false,
  activeLetter,
  slotLabel,
  onLetter,
}: Props) {
  return (
    <ol dir="rtl" className="flex justify-center gap-3 sm:gap-4">
      {letters.map((letter, index) => {
        const reading = withVowels ? letter.reading : letter.reading[0];
        if (index >= filled) {
          return (
            <li
              key={letter.char}
              className="h-24 w-20 rounded-2xl border-2 border-dashed border-ink/20 sm:w-24"
            />
          );
        }
        return (
          <li key={letter.char} className="animate-drop">
            <button
              type="button"
              onClick={() => onLetter?.(index)}
              onFocus={() => onLetter?.(index)}
              aria-label={format(slotLabel, {
                name: letter.name[locale],
                reading,
              })}
              className={`flex h-24 w-20 flex-col items-center justify-between rounded-2xl border-2 bg-white pb-1.5 transition-colors sm:w-24 ${
                activeLetter === index ? "border-lagoon" : "border-ink/15"
              }`}
            >
              <span lang="ar" className="font-arabic text-5xl leading-[4rem]">
                {withVowels ? letter.syllable : letter.char}
              </span>
              <span
                dir="ltr"
                className="font-title text-lg leading-none font-bold text-lagoon"
              >
                {reading}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
