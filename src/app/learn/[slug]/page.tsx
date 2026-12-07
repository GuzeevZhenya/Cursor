import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonBody } from "@/components/lesson-body";
import { getLesson, lessons } from "@/lib/lessons";

type Params = { slug: string };

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "Урок не найден" };
  return { title: `${lesson.title} — Полгода до плана`, description: lesson.summary };
}

export default async function LessonPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const index = lessons.findIndex((item) => item.slug === slug);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <article className="max-w-3xl">
      <p className="text-sm text-muted-foreground">
        Урок {index + 1} из {lessons.length} · {lesson.minutes}
      </p>
      <h1 className="mt-2 font-heading text-4xl leading-tight">{lesson.title}</h1>
      <p className="mt-3 text-lg text-muted-foreground">{lesson.summary}</p>
      <div className="mt-8">
        <LessonBody blocks={lesson.blocks} />
      </div>
      <nav className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-sm sm:flex-row sm:justify-between">
        {previous ? (
          <Link href={`/learn/${previous.slug}`} className="underline-offset-4 hover:underline">
            Назад: {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/learn/${next.slug}`} className="underline-offset-4 hover:underline">
            Дальше: {next.title}
          </Link>
        ) : (
          <Link href="/practice" className="underline-offset-4 hover:underline">
            Перейти к кейсу
          </Link>
        )}
      </nav>
    </article>
  );
}
