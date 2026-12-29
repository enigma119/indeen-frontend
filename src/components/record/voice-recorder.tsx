"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "@/i18n/format";
import { zipVoices } from "@/lib/recording";

/** Une chose à dire : son nom de fichier, ce qui est écrit, comment on le lit. */
type RecordItem = { id: string; text: string; name: string };

export type RecordPart = {
  id: string;
  title: string;
  hint: string;
  items: RecordItem[];
};

type Props = {
  parts: RecordPart[];
  messages: {
    record: string;
    stop: string;
    redo: string;
    listen: string;
    count: string;
    download: string;
    denied: string;
    unsupported: string;
  };
};

type Voice = { blob: Blob; url: string };

export function VoiceRecorder({ parts, messages }: Props) {
  const [voices, setVoices] = useState<Record<string, Voice>>({});
  /** Son en cours, dès la demande d'accès au micro. */
  const [active, setActive] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const done = Object.keys(voices).length;
  const total = parts.reduce((sum, { items }) => sum + items.length, 0);

  // Les voix ne sont gardées nulle part : on prévient avant de quitter la page.
  useEffect(() => {
    if (!done) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [done]);

  // Le micro ne reste jamais ouvert après la page.
  useEffect(
    () => () =>
      recorder.current?.stream.getTracks().forEach((track) => track.stop()),
    [],
  );

  const start = async (id: string) => {
    if (!navigator.mediaDevices || !("MediaRecorder" in window)) {
      setError(messages.unsupported);
      return;
    }
    setError(null);
    setActive(id);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const current = new MediaRecorder(stream);
      current.ondataavailable = ({ data }) => chunks.push(data);
      current.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunks, { type: current.mimeType });
        setVoices((all) => {
          if (all[id]) URL.revokeObjectURL(all[id].url);
          return { ...all, [id]: { blob, url: URL.createObjectURL(blob) } };
        });
        setActive(null);
      };
      recorder.current = current;
      current.start();
    } catch {
      setError(messages.denied);
      setActive(null);
    }
  };

  const stop = () => {
    if (recorder.current?.state === "recording") recorder.current.stop();
  };

  const download = async () => {
    const zip = await zipVoices(
      Object.fromEntries(
        Object.entries(voices).map(([id, { blob }]) => [id, blob]),
      ),
    );
    const link = document.createElement("a");
    link.href = URL.createObjectURL(zip);
    link.download = "voix.zip";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
  };

  const renderItem = ({ id, text, name }: RecordItem) => {
    const recording = active === id;
    const voice = voices[id];
    const action = recording
      ? messages.stop
      : voice
        ? messages.redo
        : messages.record;
    return (
      <li
        key={id}
        className="scroll-mb-32 flex items-center gap-3 rounded-2xl bg-mist p-3"
      >
        <span
          lang="ar"
          className="min-w-14 text-center font-arabic text-4xl leading-[4rem]"
        >
          {text}
        </span>
        <span className="flex-1 font-title text-xl font-bold">{name}</span>
        {voice && !recording && (
          <button
            type="button"
            onClick={() => void new Audio(voice.url).play()}
            aria-label={format(messages.listen, { name })}
            className="grid size-12 place-items-center rounded-full bg-lagoon text-white hover:bg-night"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
              <path d="M8 5V19L19 12Z" fill="currentColor" />
            </svg>
          </button>
        )}
        <button
          type="button"
          disabled={active !== null && !recording}
          onClick={() => (recording ? stop() : start(id))}
          aria-label={format(action, { name })}
          className={`grid size-12 scroll-mb-32 place-items-center rounded-full disabled:opacity-40 ${
            recording
              ? "bg-coral text-white"
              : "bg-coral-soft text-coral hover:bg-coral hover:text-white"
          }`}
        >
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
            {recording ? (
              <rect
                x="6"
                y="6"
                width="12"
                height="12"
                rx="2"
                fill="currentColor"
              />
            ) : voice ? (
              <path
                d="M6 12A6 6 0 1 0 8.5 7.1M9 3V8H14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <circle cx="12" cy="12" r="7" fill="currentColor" />
            )}
          </svg>
        </button>
      </li>
    );
  };

  return (
    <>
      <div className="mt-6 grid gap-4 pb-28">
        {parts.map(({ id, title, hint, items }, index) => (
          <details
            key={id}
            open={index === 0}
            className="rounded-3xl bg-white p-4 sm:p-6"
          >
            <summary className="min-h-11 cursor-pointer font-title text-2xl leading-[2.75rem] font-bold">
              {title}{" "}
              <span className="font-sans text-base font-normal whitespace-nowrap text-ink/75">
                {format(messages.count, {
                  done: items.filter((item) => voices[item.id]).length,
                  total: items.length,
                })}
              </span>
            </summary>
            <p className="mt-1">{hint}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {items.map(renderItem)}
            </ul>
          </details>
        ))}
      </div>
      <div className="fixed inset-x-0 bottom-0 bg-night text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3">
          <p role="status" className="font-semibold">
            {error ?? format(messages.count, { done, total })}
          </p>
          <button
            type="button"
            disabled={!done || active !== null}
            onClick={download}
            className="min-h-12 rounded-full bg-sun px-6 font-bold text-ink hover:bg-white disabled:opacity-40"
          >
            {messages.download}
          </button>
        </div>
      </div>
    </>
  );
}
