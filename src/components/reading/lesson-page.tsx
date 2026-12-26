import Link from "next/link";
import type { LessonSection } from "@/content/reading/lessons";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LessonSections } from "./lesson-sections";

type Props = {
  title: string;
  sections: LessonSection[];
  /** La suite : une adresse sous /reading et son bouton. */
  next: { path: string; label: string };
};

/** Une page qui explique, avant de passer aux exercices. */
export async function LessonPage({ title, sections, next }: Props) {
  const [locale, { reading, alphabet }] = await Promise.all([
    getLocale(),
    getDictionary(),
  ]);

  return (
    <main className="flex-1 bg-mist">
      <div className="mx-auto max-w-3xl px-5 pt-3 pb-8">
        <Link
          href={`/${locale}/reading`}
          className="-ml-4 inline-grid min-h-11 place-items-center rounded-full px-4 font-semibold hover:bg-ink/5"
        >
          {reading.back}
        </Link>
        <h1 className="mt-2 font-title text-4xl leading-tight font-bold">
          {title}
        </h1>
        <LessonSections
          sections={sections}
          locale={locale}
          messages={{ ...reading, voice: alphabet.voice }}
        />
        <Link
          href={`/${locale}/reading/${next.path}`}
          className="mt-6 grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white hover:bg-night-deep sm:ml-auto sm:w-fit"
        >
          {next.label}
        </Link>
      </div>
    </main>
  );
}
