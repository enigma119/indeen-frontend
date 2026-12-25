"use client";

import { useState, type ReactNode } from "react";
import { ListenButton } from "@/components/alphabet/listen-button";
import { Choices } from "@/components/lesson/choices";
import { WordArt } from "@/components/lesson/word-art";
import { StepFrame, type FrameMessages } from "@/components/step-frame";
import type { GlyphSign } from "@/content/lessons/types";
import type { ReadingCard, ReadingStep } from "@/content/reading/steps";
import type { Locale } from "@/i18n/config";
import { format, typeset } from "@/i18n/format";

type Messages = FrameMessages & {
  right: string;
  wrong: string;
  question: string;
  listen: string;
  source: string;
  voice: { temporary: string; noVoice: string };
};

type Props = {
  step: ReadingStep;
  locale: Locale;
  messages: Messages;
  next: ReactNode;
};

/** Les voyelles et le soukoun ressortent : c'est eux qu'on apprend ici. */
const tone = ({ kind }: GlyphSign) => (kind === "mark" ? "vowel" : "ink");

/** On découvre chaque mot, puis on les relit tous dans un autre ordre. */
export function ReadingPlayer({ step, locale, messages, next }: Props) {
  const { cards, questions } = step;
  const [position, setPosition] = useState(0);
  const [solved, setSolved] = useState(false);
  const card = cards.at(position);
  const question = card ? undefined : questions.at(position - cards.length);

  return (
    <StepFrame
      position={position}
      total={cards.length + questions.length}
      ready={Boolean(card) || solved}
      messages={messages}
      onMove={(target) => {
        setPosition(target);
        setSolved(false);
      }}
      next={next}
    >
      {card && (
        <Discover
          key={card.id}
          card={card}
          locale={locale}
          messages={messages}
        />
      )}
      {question && (
        <>
          <p className="text-center font-title text-3xl leading-tight font-bold text-balance">
            {typeset(messages.question, locale)}
          </p>
          <WordArt
            word={question.glyph}
            tone={tone}
            className="mx-auto h-44 w-full max-w-sm"
          />
          <Choices
            key={question.id}
            options={question.options.map((option) => option[locale])}
            answer={question.answer[locale]}
            messages={messages}
            onSolved={() => setSolved(true)}
          />
        </>
      )}
    </StepFrame>
  );
}

function Discover({
  card,
  locale,
  messages,
}: {
  card: ReadingCard;
  locale: Locale;
  messages: Messages;
}) {
  const [active, setActive] = useState<number | null>(null);
  const { glyph, parts, reading, line, meaning } = card;

  return (
    <>
      <p className="mx-auto max-w-md text-center text-xl leading-snug text-balance">
        {typeset(line[locale], locale)}
      </p>
      <WordArt
        word={glyph}
        tone={tone}
        activeLetter={active}
        onLetter={setActive}
        className="mx-auto h-40 w-full max-w-sm"
      />
      {parts.length > 1 && (
        <ol dir="rtl" className="flex justify-center gap-3">
          {parts.map((part, index) => (
            <li key={part.text}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className={`flex w-24 flex-col items-center rounded-2xl border-2 bg-white pb-2 transition-colors ${
                  active === index ? "border-lagoon" : "border-ink/15"
                }`}
              >
                <span lang="ar" className="font-arabic text-4xl leading-[4rem]">
                  {part.text}
                </span>
                <span
                  dir="ltr"
                  className="font-title text-xl leading-none font-bold text-lagoon"
                >
                  {part.reading[locale]}
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className="text-center">
        <p className="font-title text-4xl leading-tight font-bold">
          {reading[locale]}
        </p>
        {meaning && (
          <p className="text-lg">
            {meaning.translation[locale]}
            <span className="block text-base text-ink/70">
              {format(messages.source, {
                surah: meaning.surah,
                verse: meaning.verse,
              })}
            </span>
          </p>
        )}
      </div>
      <div className="text-center">
        <ListenButton
          recording={null}
          spoken={glyph.text}
          label={messages.listen}
          messages={messages.voice}
        />
      </div>
    </>
  );
}
