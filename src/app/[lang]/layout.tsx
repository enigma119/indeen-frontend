import type { Metadata } from "next";
import { Baloo_2, Figtree, Scheherazade_New } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import "../globals.css";

const title = Baloo_2({ variable: "--font-baloo", subsets: ["latin"] });
const body = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const arabic = Scheherazade_New({
  variable: "--font-scheherazade",
  subsets: ["arabic"],
  weight: ["400", "700"],
});

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary();
  return {
    title: meta.title,
    description: meta.description,
    alternates: { languages: { fr: "/fr", en: "/en" } },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [locale, dictionary] = await Promise.all([
    getLocale(),
    getDictionary(),
  ]);

  return (
    <html
      lang={locale}
      className={`${title.variable} ${body.variable} ${arabic.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-white font-body text-ink antialiased">
        <SiteHeader locale={locale} nav={dictionary.nav} />
        {children}
      </body>
    </html>
  );
}
