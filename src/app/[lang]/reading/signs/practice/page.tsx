import type { Metadata } from "next";
import Link from "next/link";
import { LetterGame } from "@/components/alphabet/letter-game";
import {
  ExerciseLayout,
  nextLinkStyle,
} from "@/components/reading/exercise-layout";
import { signQuestions } from "@/content/reading/lessons";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const { signs, meta } = await getDictionary();
  return { title: `${signs.title} | ${meta.title}` };
}

const OPTIONS = ["بَ", "بِ", "بُ", "بْ"];

export default async function SignsPracticePage() {
  const [locale, { signs, reading, lesson }] = await Promise.all([
    getLocale(),
    getDictionary(),
  ]);

  return (
    <ExerciseLayout
      title={signs.title}
      back={{ href: `/${locale}/reading`, label: reading.back }}
    >
      <LetterGame
        steps={signQuestions.map(({ id, prompt, answer }, index) => ({
          id,
          prompt: prompt[locale],
          answer,
          options: [...OPTIONS.slice(index), ...OPTIONS.slice(0, index)],
        }))}
        messages={{
          ...reading,
          done: reading.signsDone,
          right: lesson.right,
          wrong: lesson.wrong,
        }}
        next={
          <Link href={`/${locale}/reading/fatha`} className={nextLinkStyle}>
            {reading.startStage}
          </Link>
        }
      />
    </ExerciseLayout>
  );
}
