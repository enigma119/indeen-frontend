import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonSections } from "@/components/reading/lesson-sections";
import { getReadingStep, readingSteps } from "@/content/reading/steps";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";

type Props = PageProps<"/[lang]/reading/[step]">;

export const generateStaticParams = () =>
  readingSteps.map(({ id }) => ({ step: id }));

async function findStep(params: Props["params"]) {
  const step = getReadingStep((await params).step);
  if (!step) notFound();
  return step;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [step, locale, { meta }] = await Promise.all([
    findStep(params),
    getLocale(),
    getDictionary(),
  ]);
  return { title: `${step.title[locale]} | ${meta.title}` };
}

export default async function ReadingLessonPage({ params }: Props) {
  const [step, locale, { reading, alphabet }] = await Promise.all([
    findStep(params),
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
        <p className="mt-2 font-semibold text-lagoon">
          {format(reading.step, { number: readingSteps.indexOf(step) + 1 })}
        </p>
        <h1 className="font-title text-4xl leading-tight font-bold">
          {step.title[locale]}
        </h1>
        <LessonSections
          sections={step.lesson}
          locale={locale}
          messages={{
            tap: reading.tap,
            later: reading.later,
            voice: alphabet.voice,
          }}
        />
        <Link
          href={`/${locale}/reading/${step.id}/practice`}
          className="mt-6 grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white hover:bg-night-deep sm:ml-auto sm:w-fit"
        >
          {reading.practice}
        </Link>
      </div>
    </main>
  );
}
