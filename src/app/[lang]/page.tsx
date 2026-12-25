import { FamilyScene } from "@/components/characters/family-scene";
import { getDictionary } from "@/i18n/dictionaries";

export default async function HomePage() {
  const { home } = await getDictionary();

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
        </div>
        <FamilyScene
          label={home.scene}
          className="mx-auto w-full max-w-md self-end md:max-w-xl"
        />
      </div>
    </main>
  );
}
