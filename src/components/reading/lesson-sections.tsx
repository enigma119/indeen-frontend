"use client";

import { WordArt } from "@/components/lesson/word-art";
import type { LessonSection } from "@/content/reading/lessons";
import type { Locale } from "@/i18n/config";
import { typeset } from "@/i18n/format";
import { markTone } from "./mark-tone";
import { SoundTile, useVoice, VoiceNote } from "./sound";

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
  const { missing, say } = useVoice();

  return (
    <>
      <VoiceNote missing={missing} messages={messages.voice}>
        {messages.tap}
      </VoiceNote>
      <div className="mt-6 grid gap-5">
        {sections.map(({ id, title, glyph, text, examples, later }) => (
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
                  <li key={example.text}>
                    <SoundTile example={example} locale={locale} onPlay={say} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
