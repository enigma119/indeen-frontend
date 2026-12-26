import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingPlayer } from "@/components/reading/reading-player";
import { audiences } from "@/content/lessons/types";
import { getReadingStep, readingSteps } from "@/content/reading/steps";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";

type Props = PageProps<"/[lang]/reading/[step]/practice">;

export const generateStaticParams = () =>
  readingSteps.map(({ id }) => ({ step: id }));

async function findStep(params: Props["params"]) {
  const step = getReadingStep((await params).step);
  if (!step) notFound();
  return step;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [step, locale, { reading, meta }] = await Promise.all([
    findStep(params),
    getLocale(),
    getDictionary(),
  ]);
  const title = format(reading.practiceTitle, { title: step.title[locale] });
  return { title: `${title} | ${meta.title}` };
}

const nextLink =
  "grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white hover:bg-night-deep";

export default async function PracticePage({ params }: Props) {
  const [step, locale, { reading, lesson, alphabet, home }] = await Promise.all(
    [findStep(params), getLocale(), getDictionary()],
  );
  const following = readingSteps.at(readingSteps.indexOf(step) + 1);

  return (
    <main className="flex flex-1 flex-col bg-mist">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-3 pb-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4">
          <h1 className="font-semibold">{step.title[locale]}</h1>
          <Link
            href={`/${locale}/reading/${step.id}`}
            className="grid min-h-11 place-items-center rounded-full px-4 font-semibold hover:bg-ink/5"
          >
            {reading.lesson}
          </Link>
        </div>
        <ReadingPlayer
          step={step}
          locale={locale}
          messages={{
            ...reading,
            done: following ? reading.done : reading.allDone,
            right: lesson.right,
            wrong: lesson.wrong,
            voice: alphabet.voice,
          }}
          next={
            following ? (
              <Link
                href={`/${locale}/reading/${following.id}`}
                className={nextLink}
              >
                {reading.nextStep}
              </Link>
            ) : (
              audiences.map((audience) => (
                <Link
                  key={audience}
                  href={`/${locale}/lesson/kataba/${audience}`}
                  className={nextLink}
                >
                  {home[audience]}
                </Link>
              ))
            )
          }
        />
      </div>
    </main>
  );
}
