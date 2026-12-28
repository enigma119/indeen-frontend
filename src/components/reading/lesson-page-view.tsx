"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { isHeavy, readingOf, syllablesOf } from "@/content/reading/helpers";
import type { ReadingWord } from "@/content/reading/stage";
import type { Localized, Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import { finishLesson } from "@/lib/progress";
import type { BuildPart, LessonPage } from "@/lib/reading";
import { ArabicText } from "./arabic-text";
import { useVoice, type VoiceMessages } from "./sound";

type PageMessages = {
  letters: string;
  combine: string;
  new: string;
  known: string;
  pairs: string;
  build: string;
  buildHint: string;
  read: string;
  readHint: string;
  pageHint: string;
  classHint: string;
  showReading: string;
  playVoice: string;
  source: string;
  test: string;
};

type Props = {
  /** Sert à retenir que la leçon est finie, par exemple « fatha-3 ». */
  id: string;
  page: LessonPage;
  locale: Locale;
  messages: PageMessages & { voice: VoiceMessages };
  testHref: string;
  next: { href: string; label: string };
};

/** Une case de la page : ce qui est écrit et comment on le lit. */
type Cell = {
  key: string;
  text: string;
  /** Un début de mot se termine par un trait, que la voix ne lit pas. */
  spoken: string;
  reading: Localized;
  word?: ReadingWord;
};

const cellOf = (key: string, spoken: string, text = spoken): Cell => ({
  key,
  text,
  spoken,
  reading: readingOf(spoken),
});

const isHeavySound = (text: string) =>
  syllablesOf(text).length === 1 && isHeavy(text);

/** Tailles de l'arabe : combinaisons et débuts de mots, puis lettres et mots. */
const small = "text-3xl leading-[3.6rem] sm:text-4xl sm:leading-[4.4rem]";
const large = "text-4xl leading-[4.4rem] sm:text-5xl sm:leading-[5.6rem]";

/** La leçon entière sur une page, à lire seul ou avec un professeur. */
export function LessonPageView({
  id,
  page,
  locale,
  messages,
  testHref,
  next,
}: Props) {
  const { source, say, stop } = useVoice();
  const [showReading, setShowReading] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const [selected, setSelected] = useState<Cell | null>(null);

  const select = (cell: Cell) => {
    setSelected(cell);
    if (voiceOn) say(cell.spoken);
  };

  // « dhoughou » ne tient pas dans une petite case sur un téléphone.
  const readingSize = (reading: string, size: string) =>
    size === small && reading.length > 7
      ? "text-[0.9rem] tracking-tight"
      : "text-lg";

  const tile = (cell: Cell, size: string, style: string, note?: string) => {
    const active = selected?.key === cell.key;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => select(cell)}
        className={`flex h-full w-full flex-col items-center rounded-xl px-1 pb-2 ${style} ${
          active ? "ring-4 ring-night" : "hover:ring-2 hover:ring-lagoon"
        }`}
      >
        <ArabicText text={cell.text} className={size} />
        {/* Masquée, la lecture garde sa place : la page ne bouge pas. */}
        <span
          dir="ltr"
          className={`mt-2 font-title leading-tight font-bold sm:text-xl sm:tracking-normal ${readingSize(cell.reading[locale], size)} ${
            showReading || active ? "" : "invisible"
          }`}
        >
          {cell.reading[locale]}
        </span>
        {note && (
          <span
            dir="ltr"
            className="mt-0.5 text-sm leading-tight text-balance text-ink/75"
          >
            {note}
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      <p className="text-lg">{messages.pageHint}</p>
      <p className="mt-1 text-ink/75">{messages.classHint}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Toggle
          on={showReading}
          onChange={setShowReading}
          label={messages.showReading}
        />
        <Toggle
          on={voiceOn}
          onChange={(on) => {
            setVoiceOn(on);
            stop();
          }}
          label={messages.playVoice}
        />
      </div>

      <div className="mt-5 grid gap-5">
        {page.newSyllables.length > 0 && (
          <Section id="letters" title={messages.letters}>
            <ul dir="rtl" className="grid grid-cols-4 gap-2 sm:grid-cols-7">
              {page.newSyllables.map((letter) => (
                <li key={letter}>
                  {tile(
                    cellOf(letter, letter),
                    large,
                    isHeavySound(letter) ? "bg-coral-soft" : "bg-lagoon-soft",
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {page.combinations.length > 0 && (
          <Section id="combine" title={messages.combine}>
            {page.combinations.map(({ kind, columns, items }) => (
              <div key={kind} className="mt-3 first-of-type:mt-0">
                <h3 className="mb-2 text-lg font-semibold text-lagoon">
                  {messages[kind]}
                </h3>
                <ul
                  dir="rtl"
                  className="grid gap-2"
                  style={{
                    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                  }}
                >
                  {items.map((text, index) => (
                    <li key={index}>
                      {tile(
                        cellOf(`${kind}-${index}`, text),
                        small,
                        isHeavySound(text)
                          ? "bg-coral-soft"
                          : // Une ligne sur deux change de teinte, pour ne pas se perdre.
                            Math.floor(index / columns) % 2 === 0
                            ? "bg-lagoon-soft"
                            : "bg-mist",
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>
        )}

        {page.build.length > 0 && (
          <Section id="build" title={messages.build} hint={messages.buildHint}>
            <ul className="grid gap-2">
              {page.build.map(({ word, parts }, row) => (
                <li key={word.text}>
                  <BuildRow
                    word={word}
                    parts={parts}
                    tile={(cell) =>
                      tile(
                        cell,
                        small,
                        cell.word
                          ? "bg-sun-soft"
                          : row % 2 === 0
                            ? "bg-lagoon-soft"
                            : "bg-mist",
                      )
                    }
                  />
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section id="read" title={messages.read} hint={messages.readHint}>
          <ul dir="rtl" className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {page.read.map((word) => (
              <li key={word.text}>
                {tile(
                  { ...cellOf(`read-${word.text}`, word.text), word },
                  large,
                  "bg-lagoon-soft",
                  word.translation[locale],
                )}
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Link
          href={next.href}
          onClick={() => finishLesson(id)}
          className="grid min-h-14 flex-1 place-items-center rounded-full border-2 border-night px-7 text-center text-lg font-bold hover:bg-white sm:flex-none"
        >
          {next.label}
        </Link>
        <Link
          href={testHref}
          className="grid min-h-14 flex-1 place-items-center rounded-full bg-night px-7 text-center text-lg font-bold text-white hover:bg-night-deep sm:flex-none"
        >
          {messages.test}
        </Link>
      </div>

      {/* La case touchée, en grand : le professeur montre, l'élève lit. */}
      <div role="status" className="sticky bottom-3 z-10 mt-6">
        {selected && (
          <div className="flex items-center gap-4 rounded-3xl bg-white px-5 py-2 shadow-[0_4px_24px_rgb(16_38_74/0.28)]">
            <div className="flex-1">
              <p className="font-title text-3xl leading-tight font-bold text-lagoon">
                {selected.reading[locale]}
              </p>
              {selected.word && (
                <p className="leading-snug">
                  {selected.word.translation[locale]}
                  <span className="block text-base text-ink/70">
                    {format(messages.source, {
                      surah: selected.word.surah,
                      verse: selected.word.verse,
                    })}
                  </span>
                </p>
              )}
              {voiceOn && (
                <p className="text-sm text-ink/70">{messages.voice[source]}</p>
              )}
            </div>
            <ArabicText
              text={selected.text}
              className="text-6xl leading-[6.5rem] sm:text-7xl sm:leading-[8rem]"
            />
          </div>
        )}
      </div>
    </>
  );
}

function Section({
  id,
  title,
  hint,
  children,
}: {
  id: string;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="-mx-2 rounded-3xl bg-white p-3 sm:mx-0 sm:p-6"
    >
      <h2 id={id} className="px-1 font-title text-2xl font-bold">
        {title}
      </h2>
      {hint && <p className="px-1">{hint}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Toggle({
  on,
  onChange,
  label,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="flex min-h-12 items-center gap-3 rounded-full bg-white px-4 font-semibold"
    >
      <span
        aria-hidden
        className={`flex h-6 w-10 rounded-full p-0.5 transition-colors ${on ? "bg-lagoon" : "bg-ink/35"}`}
      >
        <span
          className={`size-5 rounded-full bg-white transition-transform ${on ? "translate-x-4" : ""}`}
        />
      </span>
      {label}
    </button>
  );
}

/** Une ligne par mot, qui grandit : ka, puis kata, puis kataba. */
function BuildRow({
  word,
  parts,
  tile,
}: {
  word: ReadingWord;
  parts: BuildPart[];
  tile: (cell: Cell) => ReactNode;
}) {
  const key = (index: number) => `build-${word.text}-${index}`;
  const widths = parts.map((_, index) => `${index + 2}fr`);

  return (
    <div
      dir="rtl"
      className="grid gap-1"
      style={{
        gridTemplateColumns: `${widths.join(" ")} ${parts.length + 3}fr`,
      }}
    >
      {parts.map(({ shown, text }, index) => (
        <div key={index}>{tile(cellOf(key(index), text, shown))}</div>
      ))}
      <div>{tile({ ...cellOf(key(parts.length), word.text), word })}</div>
    </div>
  );
}
