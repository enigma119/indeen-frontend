"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Portrait } from "@/components/characters/portrait";
import type { CharacterName } from "@/components/characters/cast";
import type {
  Audience,
  GlyphSign,
  Lesson,
  Line,
} from "@/content/lessons/types";
import type { Locale } from "@/i18n/config";
import { format, typeset } from "@/i18n/format";
import { buildScenes, needsAnswer, type Scene } from "@/lib/lesson";
import { Assemble } from "./assemble";
import { Choices } from "./choices";
import { Countdown } from "./countdown";
import { LetterSlots } from "./letter-slots";
import { WordArt, type Tone } from "./word-art";

export type LessonMessages = {
  back: string;
  next: string;
  start: string;
  step: string;
  pilot: string;
  wrong: string;
  right: string;
  ready: string;
  answer: string;
  again: string;
  slot: string;
};

type Props = {
  lesson: Lesson;
  audience: Audience;
  locale: Locale;
  messages: LessonMessages;
  /** Lien pour quitter, et lien de fin : ils dépendent de l'endroit qui affiche la leçon. */
  quit: ReactNode;
  finish: ReactNode;
};

export function LessonPlayer({
  lesson,
  audience,
  locale,
  messages,
  quit,
  finish,
}: Props) {
  const scenes = buildScenes(lesson);
  const [position, setPosition] = useState(0);
  const [solved, setSolved] = useState(false);
  const scene = scenes[position];
  const line = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);

  const goTo = (next: number) => {
    moved.current = true;
    setPosition(next);
    setSolved(false);
  };
  const markSolved = useCallback(() => setSolved(true), []);

  // Le lecteur d'écran et le clavier suivent chaque nouvelle étape.
  useEffect(() => {
    if (moved.current) line.current?.focus();
  }, [position]);

  const kids = audience === "kids";
  const locked = needsAnswer(scene) && !solved;

  return (
    <main
      className={`flex flex-1 flex-col ${kids ? "bg-lagoon-soft" : "bg-mist"}`}
    >
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 pt-4 pb-5">
        <div className="flex items-center gap-4">
          {quit}
          <Progress
            label={format(messages.step, {
              current: position + 1,
              total: scenes.length,
            })}
            current={position}
            total={scenes.length}
            stars={kids}
          />
        </div>

        <Stage
          key={position}
          scene={scene}
          lesson={lesson}
          locale={locale}
          messages={messages}
          onSolved={markSolved}
          speech={
            <Speech speaker={speakerFor(scene, audience)}>
              <p
                ref={line}
                tabIndex={-1}
                className={`text-pretty outline-none ${
                  kids ? "text-2xl leading-snug font-semibold" : "text-xl"
                }`}
              >
                {typeset(lineFor(scene, lesson)[audience][locale], locale)}
              </p>
            </Speech>
          }
        />

        <div className="mt-6 flex items-center justify-between gap-3">
          {position > 0 ? (
            <button
              type="button"
              onClick={() => goTo(scene.kind === "done" ? 0 : position - 1)}
              className="min-h-14 rounded-full px-5 font-semibold hover:bg-ink/5"
            >
              {scene.kind === "done" ? messages.again : messages.back}
            </button>
          ) : (
            <p className="max-w-52 text-sm text-ink/70">{messages.pilot}</p>
          )}
          {scene.kind === "done" ? (
            finish
          ) : (
            <button
              type="button"
              disabled={locked}
              onClick={() => goTo(position + 1)}
              className="min-h-14 rounded-full bg-night px-9 text-lg font-bold text-white transition-colors hover:bg-night-deep disabled:bg-ink/12 disabled:text-ink/55"
            >
              {position === 0 ? messages.start : messages.next}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}

function lineFor(scene: Scene, lesson: Lesson): Line {
  switch (scene.kind) {
    case "letter":
      return lesson.letters[scene.index].line;
    case "find":
      return lesson.find.line;
    case "mix":
      return lesson.mix.line;
    case "meaning":
      return lesson.meaning.line;
    default:
      return lesson[scene.kind];
  }
}

/** Les personnages guident les enfants partout, et les plus grands aux moments clés. */
function speakerFor(scene: Scene, audience: Audience): CharacterName | null {
  if (["challenge", "meaning", "done"].includes(scene.kind)) {
    return "bigBrother";
  }
  if (audience === "adults") return null;
  return ["find", "assemble", "mix"].includes(scene.kind) ? "girl" : "boy";
}

type StageProps = {
  scene: Scene;
  lesson: Lesson;
  locale: Locale;
  messages: LessonMessages;
  speech: ReactNode;
  onSolved: () => void;
};

function Stage({
  scene,
  lesson,
  locale,
  messages,
  speech,
  onSolved,
}: StageProps) {
  const [active, setActive] = useState<number | null>(
    scene.kind === "letter" ? scene.index : null,
  );
  const [placed, setPlaced] = useState(0);
  const { letters } = lesson;

  const toneOf = ({ kind, letterIndex }: GlyphSign): Tone => {
    switch (scene.kind) {
      case "letter":
        return kind === "letter" && letterIndex <= scene.index
          ? "letter"
          : "ink";
      case "vowels":
        return kind === "mark"
          ? "vowel"
          : letterIndex === active
            ? "letter"
            : "ink";
      case "assemble":
        if (letterIndex >= placed) return "faded";
        return kind === "mark" ? "vowel" : "letter";
      default:
        return "ink";
    }
  };

  return (
    <div className="flex flex-1 flex-col justify-center gap-6 py-5">
      {speech}
      {scene.kind === "meaning" ? (
        <Meaning lesson={lesson} locale={locale} />
      ) : (
        scene.kind !== "find" && (
          <WordArt
            word={scene.kind === "mix" ? lesson.mix.word : lesson.word}
            tone={toneOf}
            activeLetter={active}
            onLetter={
              scene.kind === "letter" || scene.kind === "vowels"
                ? setActive
                : undefined
            }
            className="mx-auto h-44 w-full max-w-md sm:h-56"
          />
        )
      )}
      {(scene.kind === "letter" || scene.kind === "vowels") && (
        <LetterSlots
          letters={letters}
          locale={locale}
          filled={scene.kind === "letter" ? scene.index + 1 : letters.length}
          withVowels={scene.kind === "vowels"}
          activeLetter={active}
          slotLabel={messages.slot}
          onLetter={setActive}
        />
      )}
      {scene.kind === "find" && (
        <Choices
          {...lesson.find}
          arabic
          messages={messages}
          onSolved={onSolved}
        />
      )}
      {scene.kind === "assemble" && (
        <Assemble
          letters={letters}
          locale={locale}
          messages={messages}
          onPlaced={(count) => {
            setPlaced(count);
            if (count === letters.length) onSolved();
          }}
        />
      )}
      {scene.kind === "read" && (
        <Countdown
          readyLabel={messages.ready}
          answerLabel={messages.answer}
          answer={lesson.reading}
          onRevealed={onSolved}
        />
      )}
      {scene.kind === "mix" && (
        <Choices {...lesson.mix} messages={messages} onSolved={onSolved} />
      )}
    </div>
  );
}

function Meaning({ lesson, locale }: { lesson: Lesson; locale: Locale }) {
  const { translation, relative, sharedLetters, source } = lesson.meaning;
  const cards = [
    {
      word: lesson.word,
      reading: lesson.reading,
      translation: translation[locale],
      shared: lesson.letters.map((_, index) => index),
    },
    {
      word: relative.word,
      reading: relative.reading[locale],
      translation: relative.translation[locale],
      shared: sharedLetters,
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {cards.map(({ word, reading, translation, shared }) => (
          <div
            key={word.text}
            className="rounded-3xl bg-sun-soft px-3 pt-3 pb-5 text-center"
          >
            <WordArt
              word={word}
              tone={({ kind, letterIndex }) =>
                kind === "letter" && shared.includes(letterIndex)
                  ? "letter"
                  : "ink"
              }
              className="mx-auto h-28 sm:h-36"
            />
            <p className="font-title text-2xl font-bold">{reading}</p>
            <p>{translation}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center">{typeset(source[locale], locale)}</p>
    </div>
  );
}

function Speech({
  speaker,
  children,
}: {
  speaker: CharacterName | null;
  children: ReactNode;
}) {
  if (!speaker) {
    return <div className="mx-auto max-w-xl text-center">{children}</div>;
  }
  return (
    <div className="flex items-end gap-3 sm:gap-5">
      <Portrait name={speaker} className="w-24 shrink-0 sm:w-32" />
      <div className="mb-3 flex-1 rounded-3xl rounded-bl-md bg-white px-5 py-4 text-ink">
        {children}
      </div>
    </div>
  );
}

function Progress({
  label,
  current,
  total,
  stars,
}: {
  label: string;
  current: number;
  total: number;
  stars: boolean;
}) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={current + 1}
      className="flex flex-1 items-center gap-1"
    >
      {Array.from({ length: total }, (_, index) =>
        stars ? (
          <svg key={index} viewBox="0 0 24 24" className="max-w-7 flex-1">
            <path
              d="M12 1Q12 12 23 12Q12 12 12 23Q12 12 1 12Q12 12 12 1Z"
              strokeWidth="2.5"
              strokeLinejoin="round"
              className={
                index <= current
                  ? "fill-coral stroke-coral"
                  : "fill-white stroke-ink/25"
              }
            />
          </svg>
        ) : (
          <span
            key={index}
            className={`h-2.5 flex-1 rounded-full transition-colors ${index <= current ? "bg-lagoon" : "bg-ink/12"}`}
          />
        ),
      )}
    </div>
  );
}
