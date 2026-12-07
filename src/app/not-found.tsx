import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl space-y-3">
      <h1 className="font-heading text-4xl">Такой страницы нет</h1>
      <p className="text-muted-foreground">Урок с этим адресом не входил в маршрут.</p>
      <Link href="/learn" className="underline underline-offset-4">
        К списку уроков
      </Link>
    </div>
  );
}
