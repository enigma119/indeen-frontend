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
              <Link
                href={`/${locale}/reading/${id}`}
                className="flex items-center gap-4 rounded-3xl bg-white p-4 transition-colors hover:bg-lagoon-soft sm:gap-6 sm:p-5"
              >
                <span
                  lang="ar"
                  className="w-24 shrink-0 rounded-2xl bg-sun-soft pb-3 text-center font-arabic text-5xl leading-[5rem]"
                >
                  {sample}
                </span>
                <span>
                  <span className="block font-semibold text-lagoon">
                    {format(reading.step, { number: index + 1 })}
                  </span>
                  <span className="block font-title text-2xl leading-tight font-bold">
                    {title[locale]}
                  </span>
                  <span className="mt-1 block">
                    {typeset(summary[locale], locale)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
