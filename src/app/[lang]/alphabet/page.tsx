import type { Metadata } from "next";
import Link from "next/link";
import { groups, lettersOf } from "@/content/alphabet/letters";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { format } from "@/i18n/format";

export async function generateMetadata(): Promise<Metadata> {
  const { alphabet, meta } = await getDictionary();
  return { title: `${alphabet.title} | ${meta.title}` };
}

export default async function AlphabetPage() {
  const [{ alphabet }, locale] = await Promise.all([
    getDictionary(),
    getLocale(),
  ]);

  return (
    <main className="flex-1 bg-mist">
      <div className="mx-auto max-w-4xl px-5 py-8 sm:py-12">
        <h1 className="font-title text-4xl leading-tight font-bold sm:text-5xl">
          {alphabet.title}
        </h1>
        <p className="mt-2 max-w-[38rem] text-lg">{alphabet.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {groups.map((group, index) => {
            const number = index + 1;
            return (
              <section
                key={number}
                aria-labelledby={`group-${number}`}
                className="flex flex-col rounded-3xl bg-white p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h2
                    id={`group-${number}`}
                    className="font-title text-xl font-bold"
                  >
                    {format(alphabet.group, { number })}
                  </h2>
                  <Link
                    href={`/${locale}/alphabet/game/${number}`}
                    className="grid min-h-11 place-items-center rounded-full bg-sun px-4 font-bold hover:bg-sun-soft"
                  >
                    {alphabet.play}
                  </Link>
                </div>
                <ul dir="rtl" className="mt-4 flex gap-2">
                  {lettersOf(group).map(({ id, char, name }) => (
                    <li key={id} className="flex-1">
                      <Link
                        href={`/${locale}/alphabet/${id}`}
                        aria-label={format(alphabet.open, {
                          name: name[locale],
                        })}
                        className="flex flex-col items-center rounded-2xl bg-lagoon-soft pb-2 transition-colors hover:bg-lagoon hover:text-white"
                      >
                        <span
                          lang="ar"
                          className="h-24 font-arabic text-5xl leading-[4.9rem]"
                        >
                          {char}
                        </span>
                        <span dir="ltr" className="font-semibold">
                          {name[locale]}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
