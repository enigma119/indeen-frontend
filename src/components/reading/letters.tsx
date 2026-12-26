"use client";

import { useState } from "react";
import { ListenButton } from "@/components/alphabet/listen-button";
import { Choices } from "@/components/lesson/choices";
import { getLetter, type LetterId } from "@/content/alphabet/letters";
import { readingOf, textOf } from "@/content/reading/helpers";
import type { Localized, Locale } from "@/i18n/config";
import { format, typeset } from "@/i18n/format";
import type { ReadingMessages } from "./messages";
import { SoundTile, useVoice, VoiceNote } from "./sound";

type Shared = { locale: Locale; messages: ReadingMessages };

const tileOf = (ids: LetterId[]) => ({
  text: textOf(ids),
  reading: readingOf(ids),
  // La couleur des lettres lourdes, seulement quand la lettre est seule.
  heavy: ids.length === 1 && getLetter(ids[0])?.heavy,
});

export function ListenLetters({
  letters,
  locale,
  messages,
}: Shared & { letters: LetterId[] }) {
  const { missing, say } = useVoice();

  return (
    <>
      <VoiceNote missing={missing} messages={messages.voice}>
        {messages.listenHint}
      </VoiceNote>
      <ul dir="rtl" className="flex flex-wrap justify-center gap-2">
        {letters.map((id) => (
          <li key={id} className="w-20 sm:w-24">
            <SoundTile example={tileOf([id])} locale={locale} onPlay={say} />
          </li>
        ))}
      </ul>
    </>
  );
}

export function ListenPairs({
  pairs,
  locale,
  messages,
}: Shared & { pairs: [LetterId, LetterId][] }) {
  const { missing, say } = useVoice();

  return (
    <>
      <VoiceNote missing={missing} messages={messages.voice}>
        {messages.pairsHint}
      </VoiceNote>
      <ul dir="rtl" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {pairs.map((pair) => (
          <li
            key={pair.join()}
            className="grid grid-cols-2 gap-2 rounded-3xl bg-white p-2"
          >
            {pair.map((id) => (
              <SoundTile
                key={id}
                example={tileOf([id])}
                locale={locale}
                onPlay={say}
              />
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}

/** Comme le tableau d'un livre, une ligne à la fois : il tient sur un téléphone. */
export function LetterGrid({
  known,
  firsts,
  seconds,
  locale,
  messages,
}: Shared & { known: boolean; firsts: LetterId[]; seconds: LetterId[] }) {
  const { missing, say } = useVoice();
  const [first, setFirst] = useState(firsts[0]);

  return (
    <>
      <div>
        <p className="text-lg font-semibold">
          {known ? messages.withKnown : messages.withNew}
        </p>
        <VoiceNote missing={missing} messages={messages.voice}>
          {messages.firstLetter}
        </VoiceNote>
      </div>
      <div
        dir="rtl"
        role="group"
        aria-label={messages.firstLetter}
        className="flex flex-wrap justify-center gap-2"
      >
        {firsts.map((id) => (
          <button
            key={id}
            type="button"
            lang="ar"
            aria-pressed={id === first}
            onClick={() => setFirst(id)}
            className={`h-14 w-12 rounded-xl border-2 font-arabic text-3xl leading-[3rem] ${
              id === first
                ? "border-night bg-night text-white"
                : "border-ink/20 bg-white hover:border-lagoon"
            }`}
          >
            {textOf([id])}
          </button>
        ))}
      </div>
      <ul dir="rtl" className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {seconds.map((second) => (
          <li key={second}>
            <SoundTile
              example={tileOf([first, second])}
              locale={locale}
              onPlay={say}
            />
          </li>
        ))}
      </ul>
    </>
  );
}

export function FindLetter({
  letter,
  reading,
  options,
  locale,
  messages,
  onSolved,
}: Shared & {
  letter: LetterId;
  reading: Localized;
  options: string[];
  onSolved: (firstTry: boolean) => void;
}) {
  return (
    <>
      <p className="text-center font-title text-3xl leading-tight font-bold">
        {typeset(format(messages.find, { reading: reading[locale] }), locale)}
      </p>
      <div className="text-center">
        <ListenButton
          recording={null}
          spoken={textOf([letter])}
          label={messages.listen}
          messages={messages.voice}
        />
      </div>
      <Choices
        options={options}
        answer={textOf([letter])}
        arabic
        messages={messages}
        onSolved={onSolved}
      />
    </>
  );
}
