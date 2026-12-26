"use client";

import { useEffect, useState } from "react";
import { WordArt } from "@/components/lesson/word-art";
import type { Example, LessonSection } from "@/content/reading/lessons";
import type { Locale } from "@/i18n/config";
import { typeset } from "@/i18n/format";
import { speakArabic } from "@/lib/speech";
import { markTone } from "./mark-tone";

type Props = {
  sections: LessonSection[];
  locale: Locale;
  messages: {
    tap: string;
    later: string;
    voice: { temporary: string; noVoice: string };
  };
};

/** La leçon : une explication à la fois, avec des cases à toucher pour écouter. */
export function LessonSections({ sections, locale, messages }: Props) {
  const [missing, setMissing] = useState(false);

  // Chrome ne charge ses voix qu'après un premier appel.
  useEffect(() => {
    window.speechSynthesis?.getVoices();
    return () => window.speechSynthesis?.cancel();
  }, []);

  const tile = (example: Example) => (
    <Tile
      example={example}
      locale={locale}
      onPlay={() => setMissing(!speakArabic(example.text))}
    />
  );

  return (
    <>
      {/* Sans voix arabe, le message reste visible même en bas de la leçon. */}
      <p
        role="status"
        className={`mt-2 max-w-[38rem] text-lg ${
          missing ? "sticky top-2 z-10 rounded-2xl bg-ink p-4 text-white" : ""
        }`}
      >
        {missing
          ? messages.voice.noVoice
          : `${messages.tap} ${messages.voice.temporary}`}
      </p>
      <div className="mt-6 grid gap-5">
        {sections.map(({ id, title, glyph, text, examples, sums, later }) => (
          <section
            key={id}
            aria-labelledby={id}
            className="rounded-3xl bg-white p-5 sm:p-6"
          >
            <div className="flex items-start gap-5">
              <div className="flex-1">
                {later && (
                  <p className="mb-1 font-semibold text-lagoon">
                    {messages.later}
                  </p>
                )}
                <h2
                  id={id}
                  className="font-title text-2xl leading-tight font-bold"
                >
                  {typeset(title[locale], locale)}
                </h2>
                {text.map((line) => (
                  <p key={line.en} className="mt-2 text-lg leading-snug">
                    {typeset(line[locale], locale)}
                  </p>
                ))}
              </div>
              {glyph && (
                <WordArt
                  word={glyph}
                  tone={markTone}
                  className="h-28 w-24 shrink-0 sm:h-36 sm:w-36"
                />
              )}
            </div>
            {sums?.map(({ parts, result }) => (
              <div
                key={result.text}
                dir="rtl"
                className="mt-4 flex items-center justify-center gap-2 font-title text-2xl font-bold"
              >
                {tile(parts[0])}
                <span aria-hidden="true">+</span>
                {tile(parts[1])}
                <span aria-hidden="true">=</span>
                {tile(result)}
              </div>
            ))}
            {examples && (
              <ul
                dir="rtl"
                className={`mt-4 grid gap-2 ${
                  examples.length > 3
                    ? "grid-cols-4 sm:grid-cols-7"
                    : "grid-cols-3"
                }`}
              >
                {examples.map((example) => (
                  <li key={example.text}>{tile(example)}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}

function Tile({
  example: { text, reading, heavy },
  locale,
  onPlay,
}: {
  example: Example;
  locale: Locale;
  onPlay: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className={`flex w-full min-w-[4.5rem] flex-col items-center rounded-2xl pb-2 transition-colors hover:bg-lagoon hover:text-white ${
        heavy ? "bg-sun-soft" : "bg-lagoon-soft"
      }`}
    >
      <span
        lang="ar"
        dir="rtl"
        className="h-20 pt-1.5 font-arabic text-4xl leading-[4.4rem] font-normal"
      >
        {text}
      </span>
      <span dir="ltr" className="font-title text-xl leading-none font-bold">
        {reading[locale]}
      </span>
    </button>
  );
}
