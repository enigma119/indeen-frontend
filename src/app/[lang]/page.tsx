import Link from "next/link";
import { FamilyScene } from "@/components/characters/family-scene";
import { audiences } from "@/content/lessons/types";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function HomePage() {
  const [{ home }, locale] = await Promise.all([getDictionary(), getLocale()]);

  return (
    <main className="flex flex-1 flex-col bg-night text-white">
      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-rows-[auto_1fr] items-center gap-x-10 px-5 md:grid-cols-2 md:grid-rows-1">
        <div className="py-10 md:py-16">
          <h1 className="font-title text-4xl leading-[1.08] font-bold text-balance sm:text-5xl lg:text-6xl">
            {home.title}
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg text-white/85">
            {home.intro}
          </p>
          <Link
            href={`/${locale}/alphabet`}
            className="mt-7 inline-grid min-h-14 place-items-center rounded-full bg-sun px-7 text-lg font-bold text-ink hover:bg-white"
          >
            {home.alphabet}
          </Link>
          <Link
            href={`/${locale}/reading`}
            className="mt-3 grid min-h-12 w-fit place-items-center rounded-full border-2 border-white/45 px-5 font-bold hover:bg-white/10"
          >
            {home.reading}
          </Link>
          <h2 className="mt-8 font-semibold text-white/85">{home.choose}</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {audiences.map((audience) => (
              <Link
                key={audience}
                href={`/${locale}/lesson/kataba/${audience}`}
                className="grid min-h-12 place-items-center rounded-full border-2 border-white/45 px-5 font-bold hover:bg-white/10"
              >
                {home[audience]}
              </Link>
            ))}
          </div>
        </div>
        <FamilyScene
          label={home.scene}
          className="mx-auto w-full max-w-md self-end md:max-w-xl"
        />
      </div>
    </main>
  );
}
