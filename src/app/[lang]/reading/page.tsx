import type { Metadata } from "next";
import Link from "next/link";
import { LessonList } from "@/components/reading/lesson-list";
import { getLetter } from "@/content/alphabet/letters";
import { fathaLessons } from "@/content/reading/fatha";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format, typeset } from "@/i18n/format";

export async function generateMetadata(): Promise<Metadata> {
  const { reading, meta } = await getDictionary();
  return { title: `${reading.title} | ${meta.title}` };
}

const card = "rounded-3xl bg-white p-5 sm:p-6";
const heading = "font-title text-3xl leading-tight font-bold";
const button =
  "mt-4 inline-grid min-h-12 place-items-center rounded-full bg-night px-6 font-bold text-white hover:bg-night-deep";

export default async function ReadingPage() {
  const [{ reading, signs }, locale] = await Promise.all([
    getDictionary(),
    getLocale(),
  ]);
  const stage = (number: number) => format(reading.stage, { number });

  return (
    <main className="flex-1 bg-mist">
      <div className="mx-auto max-w-3xl px-5 py-8 sm:py-12">
        <h1 className="font-title text-4xl leading-tight font-bold sm:text-5xl">
          {reading.title}
        </h1>
        <p className="mt-2 max-w-[38rem] text-lg">{reading.intro}</p>
        <p className="mt-1 text-ink/70">{reading.saved}</p>

        <div className="mt-8 grid gap-5">
          <section aria-labelledby="signs" className={card}>
            <p className="font-semibold text-lagoon">{reading.begin}</p>
            <h2 id="signs" className={heading}>
              {signs.title}
            </h2>
            <p className="mt-1 text-lg">{typeset(signs.summary, locale)}</p>
            <Link href={`/${locale}/reading/signs`} className={button}>
              {reading.learn}
            </Link>
          </section>

          <section aria-labelledby="fatha" className={card}>
            <p className="font-semibold text-lagoon">{stage(1)}</p>
            <h2 id="fatha" className={heading}>
              {reading.fatha}
            </h2>
            <p className="mt-1 text-lg">
              {typeset(reading.fathaSummary, locale)}
            </p>
            <Link href={`/${locale}/reading/fatha`} className={button}>
              {reading.discover}
            </Link>
            <LessonList
              doneLabel={reading.lessonDone}
              lessons={fathaLessons.map(({ title, newLetters }, index) => ({
                id: `fatha-${index + 1}`,
                href: `/${locale}/reading/fatha/${index + 1}`,
                label: format(reading.lesson, { number: index + 1 }),
                title: title[locale],
                letters: newLetters.map((id) => getLetter(id)?.char).join(" "),
              }))}
            />
          </section>

          <section aria-labelledby="soon" className="px-5 sm:px-6">
            <h2 id="soon" className="font-title text-2xl font-bold">
              {reading.soon}
            </h2>
            <ol className="mt-2 grid gap-1 text-lg sm:grid-cols-2">
              {reading.soonList.map((title, index) => (
                <li key={title}>
                  <span className="font-semibold text-lagoon">
                    {stage(index + 2)}
                  </span>{" "}
                  {title}
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </main>
  );
}
