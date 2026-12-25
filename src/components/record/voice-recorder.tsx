"use client";

import { useEffect, useRef, useState } from "react";
import { format } from "@/i18n/format";
import { zipVoices } from "@/lib/recording";

type Props = {
  letters: { id: string; char: string; name: string }[];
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

export function VoiceRecorder({ letters, messages }: Props) {
  const [voices, setVoices] = useState<Record<string, Voice>>({});
  /** Lettre en cours, dès la demande d'accès au micro. */
  const [active, setActive] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const done = Object.keys(voices).length;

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
    link.download = "voix-lettres.zip";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
  };

  return (
    <>
      <ul className="mt-6 grid gap-3 pb-28 sm:grid-cols-2">
        {letters.map(({ id, char, name }) => {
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
              className="flex items-center gap-3 rounded-2xl bg-white p-3"
            >
              <span
                lang="ar"
                className="w-14 text-center font-arabic text-4xl leading-[4rem]"
              >
                {char}
              </span>
              <span className="flex-1 font-title text-xl font-bold">
                {name}
              </span>
              {voice && !recording && (
                <button
                  type="button"
                  onClick={() => void new Audio(voice.url).play()}
                  aria-label={format(messages.listen, { name })}
                  className="grid size-12 place-items-center rounded-full bg-lagoon text-white hover:bg-night"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    aria-hidden="true"
                  >
                    <path d="M8 5V19L19 12Z" fill="currentColor" />
                  </svg>
                </button>
              )}
              <button
                type="button"
                disabled={active !== null && !recording}
                onClick={() => (recording ? stop() : start(id))}
                aria-label={format(action, { name })}
                className={`grid size-12 place-items-center rounded-full disabled:opacity-40 ${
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
        })}
      </ul>
      <div className="fixed inset-x-0 bottom-0 bg-night text-white">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3">
          <p role="status" className="font-semibold">
            {error ?? format(messages.count, { done })}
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
