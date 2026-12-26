import type { Metadata } from "next";
import { VoiceRecorder } from "@/components/record/voice-recorder";
import { recordItems } from "@/content/record";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { typeset } from "@/i18n/format";

export async function generateMetadata(): Promise<Metadata> {
  const { record, meta } = await getDictionary();
  return { title: `${record.title} | ${meta.title}`, robots: "noindex" };
}

/** Page de travail pour le maître : son adresse lui est donnée, aucun lien n'y mène. */
export default async function RecordPage() {
  const [{ record }, locale] = await Promise.all([
    getDictionary(),
    getLocale(),
  ]);

  return (
    <main className="flex-1 bg-mist">
      <div className="mx-auto max-w-4xl px-5 py-8">
        <h1 className="font-title text-4xl leading-tight font-bold">
          {record.title}
        </h1>
        <div className="mt-3 grid max-w-[38rem] gap-2 text-lg">
          <p>{typeset(record.intro, locale)}</p>
          <p>{record.tip}</p>
          <p>{record.split}</p>
          <p className="font-semibold">{record.private}</p>
        </div>
        <VoiceRecorder
          parts={recordItems(locale).map(({ id, items }) => ({
            id,
            items,
            ...record.parts[id],
          }))}
          messages={record}
        />
      </div>
    </main>
  );
}
