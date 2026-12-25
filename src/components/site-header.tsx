import Link from "next/link";
import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  nav: { switchTo: string; switchLabel: string };
};

export function SiteHeader({ locale, nav }: Props) {
  const other: Locale = locale === "fr" ? "en" : "fr";

  return (
    <header className="bg-night text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link
          href={`/${locale}`}
          className="font-title text-2xl leading-none font-bold"
        >
          Brother in Deen
        </Link>
        <Link
          href={`/${other}`}
          lang={other}
          aria-label={nav.switchLabel}
          className="rounded-full px-4 py-2.5 font-semibold hover:bg-white/10"
        >
          {nav.switchTo}
        </Link>
      </div>
    </header>
  );
}
