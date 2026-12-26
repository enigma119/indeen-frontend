"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { onProgress, parseProgress, rawProgress } from "@/lib/progress";

type Props = {
  lessons: {
    id: string;
    href: string;
    label: string;
    title: string;
    /** Les nouvelles lettres de la leçon, s'il y en a. */
    letters: string;
  }[];
  doneLabel: string;
};

/** Les leçons d'une étape, avec une coche sur celles qui sont finies. */
export function LessonList({ lessons, doneLabel }: Props) {
  const raw = useSyncExternalStore(onProgress, rawProgress, () => "");
  const { done } = parseProgress(raw);

  return (
    <ol className="mt-4 grid gap-2">
      {lessons.map(({ id, href, label, title, letters }) => (
        <li key={id}>
          <Link
            href={href}
            className="flex min-h-16 items-center gap-3 rounded-2xl bg-lagoon-soft px-4 py-2 transition-colors hover:bg-sun-soft"
          >
            <span className="flex-1">
              <span className="block text-base font-semibold text-lagoon">
                {label}
              </span>
              <span className="block font-title text-xl leading-tight font-bold">
                {title}
              </span>
            </span>
            {letters && (
              <span
                lang="ar"
                dir="rtl"
                className="max-w-[45%] font-arabic text-2xl leading-loose"
              >
                {letters}
              </span>
            )}
            {done.includes(id) && (
              <svg
                viewBox="0 0 24 24"
                role="img"
                aria-label={doneLabel}
                className="size-8 shrink-0 text-lagoon"
              >
                <circle cx="12" cy="12" r="11" fill="currentColor" />
                <path
                  d="M7 12.5L10.5 16L17 8.5"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </Link>
        </li>
      ))}
    </ol>
  );
}
