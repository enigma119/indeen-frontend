import type { Metadata } from "next";
import Link from "next/link";
import { readingSteps } from "@/content/reading/steps";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format, typeset } from "@/i18n/format";

export async function generateMetadata(): Promise<Metadata> {
  const { reading, meta } = await getDictionary();
  return { title: `${reading.title} | ${meta.title}` };
}

export default async function ReadingPage() {
  const [{ reading }, locale] = await Promise.all([
    getDictionary(),
    getLocale(),
  ]);

  return (
    <main className="flex-1 bg-mist">
      <div className="mx-auto max-w-3xl px-5 py-8 sm:py-12">
        <h1 className="font-title text-4xl leading-tight font-bold sm:text-5xl">
          {reading.title}
        </h1>
        <p className="mt-2 max-w-[38rem] text-lg">{reading.intro}</p>
        <ol className="mt-8 grid gap-4">
          {readingSteps.map(({ id, sample, title, summary }, index) => (
            <li key={id}>
              <section
                aria-labelledby={id}
                className="flex gap-4 rounded-3xl bg-white p-4 sm:gap-6 sm:p-5"
              >
                <span
                  lang="ar"
                  aria-hidden="true"
                  className="w-24 shrink-0 self-start rounded-2xl bg-sun-soft pb-3 text-center font-arabic text-5xl leading-[5rem]"
                >
                  {sample}
                </span>
                <div>
                  <p className="font-semibold text-lagoon">
                    {format(reading.step, { number: index + 1 })}
                  </p>
                  <h2
                    id={id}
                    className="font-title text-2xl leading-tight font-bold"
                  >
                    {title[locale]}
                  </h2>
                  <p className="mt-1">{typeset(summary[locale], locale)}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link
                      href={`/${locale}/reading/${id}`}
                      aria-describedby={id}
                      className="grid min-h-11 place-items-center rounded-full bg-night px-5 font-bold text-white hover:bg-night-deep"
                    >
                      {reading.learn}
                    </Link>
                    <Link
                      href={`/${locale}/reading/${id}/practice`}
                      aria-describedby={id}
                      className="grid min-h-11 place-items-center rounded-full border-2 border-ink/20 px-4 font-bold hover:border-lagoon"
                    >
                      {reading.practice}
                    </Link>
                  </div>
                </div>
              </section>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
