import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl space-y-3">
      <h1 className="font-heading text-4xl">Такой страницы нет</h1>
      <p className="text-muted-foreground">План техподдержки собран на шести страницах.</p>
      <Link href="/" className="underline underline-offset-4">
        К порядку учёбы
      </Link>
    </div>
  );
}
