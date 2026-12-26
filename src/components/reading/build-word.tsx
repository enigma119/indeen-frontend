"use client";

import { useState } from "react";
import { ListenButton } from "@/components/alphabet/listen-button";
import { WordArt } from "@/components/lesson/word-art";
import type { ReadingWord } from "@/content/reading/fatha";
import { readingOf } from "@/content/reading/helpers";
import type { Locale } from "@/i18n/config";
import { WordMeaning } from "./word-meaning";
import type { ReadingMessages } from "./messages";

type Props = {
  word: ReadingWord;
  locale: Locale;
  messages: ReadingMessages;
};

/** Le mot se dévoile lettre par lettre : ka, puis kata, puis kataba. */
export function BuildWord({ word, locale, messages }: Props) {
  const [shown, setShown] = useState(1);
  const { letters, glyph } = word;
  const complete = shown === letters.length;
  const soFar = letters.slice(0, shown);

  return (
    <>
      <WordArt
        word={glyph}
        activeLetter={complete ? null : shown - 1}
        tone={({ kind, letterIndex }) => {
          if (letterIndex >= shown) return "faded";
          return kind === "mark" ? "vowel" : "ink";
        }}
        className="mx-auto h-40 w-full max-w-sm"
      />
      <p
        aria-live="polite"
        className="flex flex-wrap items-baseline justify-center gap-x-3 font-title text-3xl font-bold"
      >
        {shown > 1 && (
          <span className="text-ink/65">
            {readingOf(letters.slice(0, shown - 1))[locale]} +{" "}
            {readingOf([letters[shown - 1]])[locale]} =
          </span>
        )}
        <span className="text-5xl text-lagoon">{readingOf(soFar)[locale]}</span>
      </p>
      {complete ? (
        <>
          <WordMeaning word={word} locale={locale} source={messages.source} />
          <div className="text-center">
            <ListenButton
              recording={null}
              spoken={glyph.text}
              label={messages.listen}
              messages={messages.voice}
            />
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setShown(shown + 1)}
          className="mx-auto min-h-14 rounded-full bg-sun px-7 text-lg font-bold hover:bg-white"
        >
          {messages.addLetter}
        </button>
      )}
    </>
  );
}
