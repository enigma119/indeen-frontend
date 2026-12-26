import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  title: string;
  back: { href: string; label: string };
  /** Pour une page de lecture, qui profite d'un grand écran. */
  wide?: boolean;
  children: ReactNode;
};

/** La page d'un exercice : son titre, un lien pour sortir, puis les écrans. */
export function ExerciseLayout({ title, back, wide, children }: Props) {
  return (
    <main className="flex flex-1 flex-col bg-mist">
      <div
        className={`mx-auto flex w-full flex-1 flex-col px-5 pt-3 pb-6 ${wide ? "max-w-4xl" : "max-w-2xl"}`}
      >
        <div className="mb-3 flex items-center justify-between gap-x-4">
          <h1 className="font-semibold">{title}</h1>
          <Link
            href={back.href}
            className="grid min-h-11 shrink-0 place-items-center rounded-full px-4 font-semibold hover:bg-ink/5"
          >
            {back.label}
          </Link>
        </div>
        {children}
      </div>
    </main>
  );
}

export const nextLinkStyle =
  "grid min-h-14 place-items-center rounded-full bg-night px-7 text-lg font-bold text-white hover:bg-night-deep";
