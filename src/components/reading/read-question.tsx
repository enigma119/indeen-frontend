"use client";

import { useState } from "react";
import { Choices } from "@/components/lesson/choices";
import { WordArt } from "@/components/lesson/word-art";
import { readingOf, textOf } from "@/content/reading/helpers";
import type { Locale } from "@/i18n/config";
import type { Question } from "@/lib/reading";
import { markTone } from "./mark-tone";
import type { ReadingMessages } from "./messages";
import { WordMeaning } from "./word-meaning";

type Props = {
  question: Question;
  locale: Locale;
  messages: ReadingMessages;
  onSolved: (firstTry: boolean) => void;
};

/** On lit d'abord le mot entier. Le découpage aide seulement si on bloque. */
export function ReadQuestion({ question, locale, messages, onSolved }: Props) {
  const [split, setSplit] = useState(false);
  const [solved, setSolved] = useState(false);
  const { text, letters, word, answer, options } = question;

  return (
    <>
      <p className="text-center text-xl">{messages.readAloud}</p>
      {word ? (
        <WordArt
          word={word.glyph}
          tone={markTone}
          className="mx-auto h-40 w-full max-w-sm"
        />
      ) : (
        <p
          lang="ar"
          dir="rtl"
          className="text-center font-arabic text-8xl leading-[1.7]"
        >
          {text}
        </p>
      )}
      {split ? (
        <ol dir="rtl" className="flex justify-center gap-2">
          {letters.map((id, index) => (
            <li
              key={index}
              className="flex w-20 flex-col items-center rounded-2xl bg-white pb-2"
            >
              <span lang="ar" className="font-arabic text-4xl leading-[4rem]">
                {textOf([id])}
              </span>
              <span
                dir="ltr"
                className="font-title text-xl leading-none font-bold text-lagoon"
              >
                {readingOf([id])[locale]}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <button
          type="button"
          onClick={() => setSplit(true)}
          className="mx-auto min-h-11 rounded-full px-5 font-semibold underline underline-offset-4 hover:bg-ink/5"
        >
          {messages.split}
        </button>
      )}
      <Choices
        options={options.map((option) => option[locale])}
        answer={answer[locale]}
        messages={messages}
        onSolved={(firstTry) => {
          setSolved(true);
          onSolved(firstTry);
        }}
      />
      {solved && word && (
        <WordMeaning word={word} locale={locale} source={messages.source} />
      )}
    </>
  );
}
