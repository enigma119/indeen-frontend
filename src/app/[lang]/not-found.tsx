import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function NotFound() {
  const [{ notFound }, locale] = await Promise.all([
    getDictionary(),
    getLocale(),
  ]);

  return (
    <main className="grid flex-1 place-content-center gap-6 px-5 text-center">
      <h1 className="font-title text-3xl font-bold">{notFound.title}</h1>
      <Link
        href={`/${locale}`}
        className="grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white"
      >
        {notFound.home}
      </Link>
    </main>
  );
}
