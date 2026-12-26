import type { Metadata } from "next";
import { LessonPage } from "@/components/reading/lesson-page";
import { signsLesson } from "@/content/reading/lessons";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { signs, meta } = await getDictionary();
  return { title: `${signs.title} | ${meta.title}` };
}

export default async function SignsPage() {
  const { signs, reading } = await getDictionary();

  return (
    <LessonPage
      title={signs.title}
      sections={signsLesson}
      next={{ path: "signs/practice", label: reading.practice }}
    />
  );
}
