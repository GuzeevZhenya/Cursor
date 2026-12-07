import type { Metadata } from "next";
import Link from "next/link";
import { lessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Уроки — Полгода до плана",
  description: "Короткие уроки: вакансия, формулы, прогноз, мощность, сырьё и собеседование.",
};

export default function LearnPage() {
  return (
    <div className="space-y-6">
      <header className="max-w-3xl space-y-3">
        <h1 className="font-heading text-4xl">Уроки</h1>
        <p className="leading-7 text-muted-foreground">
          Курсы дают часы практики. Здесь — смысл задач, чтобы ролик не превращался в набор кнопок. Читайте по
          порядку, к калькулятору возвращайтесь на четвёртом месяце.
        </p>
      </header>
      <ol className="divide-y divide-border overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10">
        {lessons.map((lesson, index) => (
          <li key={lesson.slug}>
            <Link href={`/learn/${lesson.slug}`} className="block px-4 py-4 hover:bg-muted sm:px-5">
              <p className="text-sm text-muted-foreground">
                {index + 1}. {lesson.minutes}
              </p>
              <h2 className="font-heading text-xl">{lesson.title}</h2>
              <p className="mt-1 text-sm leading-6">{lesson.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
