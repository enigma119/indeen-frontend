"use client";

import { useState } from "react";
import type { LessonLetter } from "@/content/lessons/types";
import type { Locale } from "@/i18n/config";
import { isNextLetter, shuffledOrder } from "@/lib/lesson";
import { Feedback } from "./choices";
import { LetterSlots } from "./letter-slots";

type Props = {
  letters: LessonLetter[];
  locale: Locale;
  messages: { right: string; wrong: string; slot: string };
  onPlaced: (count: number) => void;
};

/** L'élève replace les lettres ; le mot se dessine à mesure au-dessus. */
export function Assemble({ letters, locale, messages, onPlaced }: Props) {
  const [placed, setPlaced] = useState(0);
  const [refused, setRefused] = useState<number | null>(null);
  const finished = placed === letters.length;

  const choose = (letterIndex: number) => {
    if (!isNextLetter(placed, letterIndex)) {
      setRefused(letterIndex);
      return;
    }
    setRefused(null);
    setPlaced(placed + 1);
    onPlaced(placed + 1);
  };

  return (
    <div>
      <LetterSlots
        letters={letters}
        locale={locale}
        filled={placed}
        withVowels
        activeLetter={null}
        slotLabel={messages.slot}
      />
      <div className="mt-5 flex min-h-20 justify-center gap-3">
        {shuffledOrder(letters.length)
          .filter((letterIndex) => letterIndex >= placed)
          .map((letterIndex) => (
            <button
              key={letterIndex}
              type="button"
              lang="ar"
              onClick={() => choose(letterIndex)}
              className={`h-20 w-20 rounded-2xl bg-sun font-arabic text-5xl leading-[5rem] shadow-[0_4px_0_#d99a1c] active:translate-y-1 active:shadow-none ${
                refused === letterIndex ? "animate-nudge" : ""
              }`}
            >
              {letters[letterIndex].syllable}
            </button>
          ))}
      </div>
      <Feedback
        text={
          finished ? messages.right : refused !== null ? messages.wrong : ""
        }
        good={finished}
      />
    </div>
  );
}
