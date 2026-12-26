"use client";

import { useState, type ReactNode } from "react";
import { StepFrame } from "@/components/step-frame";
import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import { finishLesson, getProgress, recordAnswer } from "@/lib/progress";
import {
  buildReview,
  REVIEW_SIZE,
  type Question,
  type Screen,
} from "@/lib/reading";
import { BuildWord } from "./build-word";
import { FindLetter, LetterGrid, ListenLetters, ListenPairs } from "./letters";
import type { ReadingMessages } from "./messages";
import { ReadQuestion } from "./read-question";

type Props = {
  /** Position de la leçon dans l'étape, à partir de 0. */
  index: number;
  screens: Screen[];
  locale: Locale;
  messages: ReadingMessages;
  next: ReactNode;
};

/** Au-dessus, on conseille de continuer. En dessous, de refaire la leçon. */
const PASS_RATE = 0.8;

const isQuestion = ({ kind }: Screen) => kind === "question" || kind === "find";

export function FathaPlayer({ index, screens, locale, messages, next }: Props) {
  const [position, setPosition] = useState(0);
  const [ready, setReady] = useState(!isQuestion(screens[0]));
  const [right, setRight] = useState(0);
  /** Choisie en arrivant à la révision, selon les erreurs de l'élève. */
  const [review, setReview] = useState<Question[]>([]);

  const total = screens.length + (index > 0 ? REVIEW_SIZE : 0);
  const steps: Screen[] = [...screens, ...review];
  const screen = steps.at(position);
  const questions = steps.filter(isQuestion).length;

  const moveTo = (target: number) => {
    let following = steps;
    if (target === screens.length && target < total) {
      const chosen = buildReview(index, getProgress().missed);
      setReview(chosen);
      following = [...screens, ...chosen];
    }
    if (target === 0) {
      setRight(0);
      setReview([]);
    }
    if (target === total) finishLesson(`fatha-${index + 1}`);
    const upcoming = following.at(target);
    setReady(Boolean(upcoming && !isQuestion(upcoming)));
    setPosition(target);
    window.scrollTo(0, 0);
  };

  const solve = (firstTry: boolean) => {
    if (firstTry) setRight(right + 1);
    if (screen?.kind === "question") recordAnswer(screen.text, firstTry);
    setReady(true);
  };

  const score = format(messages.score, { right, total: questions });
  const advice =
    right / questions >= PASS_RATE ? messages.well : messages.retry;
  const shared = { locale, messages };

  return (
    <StepFrame
      position={position}
      total={total}
      ready={ready}
      messages={{ ...messages, done: `${score} ${advice}` }}
      onMove={moveTo}
      next={next}
    >
      {screen && (
        <div key={position} className="flex flex-1 flex-col gap-6">
          <h2 className="font-title text-2xl leading-tight font-bold text-lagoon">
            {messages.phases[screen.phase]}
          </h2>
          <div className="flex flex-1 flex-col justify-center gap-6">
            {screen.kind === "listen" && (
              <ListenLetters letters={screen.letters} {...shared} />
            )}
            {screen.kind === "pairs" && (
              <ListenPairs pairs={screen.pairs} {...shared} />
            )}
            {screen.kind === "grid" && <LetterGrid {...screen} {...shared} />}
            {screen.kind === "find" && (
              <FindLetter {...screen} {...shared} onSolved={solve} />
            )}
            {screen.kind === "build" && (
              <BuildWord word={screen.word} {...shared} />
            )}
            {screen.kind === "question" && (
              <ReadQuestion question={screen} {...shared} onSolved={solve} />
            )}
          </div>
        </div>
      )}
    </StepFrame>
  );
}
