import Link from "next/link";

export default function LessonNotFound() {
  return (
    <div className="max-w-xl space-y-3">
      <h1 className="font-heading text-4xl">Такого урока нет</h1>
      <Link href="/learn" className="underline underline-offset-4">
        К списку уроков
      </Link>
    </div>
  );
}
