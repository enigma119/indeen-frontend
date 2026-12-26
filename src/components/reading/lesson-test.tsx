"use client";

import { useState, type ReactNode } from "react";
import { Choices } from "@/components/lesson/choices";
import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import { finishLesson, getProgress, recordAnswer } from "@/lib/progress";
import { buildReview, type Question } from "@/lib/reading";
import { ArabicText } from "./arabic-text";

type Props = {
  /** Position de la leçon dans l'étape, à partir de 0. */
  index: number;
  questions: Question[];
  locale: Locale;
  messages: {
    review: string;
    score: string;
    well: string;
    retry: string;
    right: string;
    wrong: string;
  };
  /** Les liens pour continuer, une fois le test fini. */
  children: ReactNode;
};

/** Au-dessus, on conseille de continuer. En dessous, de relire la leçon. */
const PASS_RATE = 0.8;

/** Toutes les questions sur une page. La révision suit, selon les erreurs. */
export function LessonTest({
  index,
  questions,
  locale,
  messages,
  children,
}: Props) {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [review, setReview] = useState<Question[]>([]);

  const total = questions.length + review.length;
  const finished = answers.length === total;
  const right = answers.filter(Boolean).length;

  const solve = (text: string, firstTry: boolean) => {
    recordAnswer(text, firstTry);
    const count = answers.length + 1;
    setAnswers([...answers, firstTry]);
    if (count < total) return;
    const chosen =
      review.length === 0 ? buildReview(index, getProgress().missed) : [];
    if (chosen.length > 0) setReview(chosen);
    else finishLesson(`fatha-${index + 1}`);
  };

  const list = (items: Question[]) => (
    <ol className="grid gap-3 sm:grid-cols-2">
      {items.map(({ text, word, answer, options }) => (
        <li key={text} className="rounded-3xl bg-white p-4 text-center">
          <ArabicText text={text} className="text-6xl leading-[6.5rem]" />
          {word && <p className="mb-2">{word.translation[locale]}</p>}
          <Choices
            compact
            options={options.map((option) => option[locale])}
            answer={answer[locale]}
            messages={messages}
            onSolved={(firstTry) => solve(text, firstTry)}
          />
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {list(questions)}
      {review.length > 0 && (
        <section aria-labelledby="review" className="mt-6">
          <h2 id="review" className="mb-3 font-title text-2xl font-bold">
            {messages.review}
          </h2>
          {list(review)}
        </section>
      )}
      <div role="status" className="mt-6 text-center text-xl">
        {finished && (
          <p>
            {format(messages.score, { right, total })}{" "}
            {right / total >= PASS_RATE ? messages.well : messages.retry}
          </p>
        )}
      </div>
      {finished && (
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          {children}
        </div>
      )}
    </>
  );
}
