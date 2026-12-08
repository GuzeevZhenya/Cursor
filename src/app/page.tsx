import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { coverage, roleDuties, studyPath } from "@/lib/support";

export const metadata: Metadata = {
  title: "Порядок учёбы",
  description: "Обязанности инженера техподдержки L1 и L2 и чем их закрыть.",
};

const pages = [
  { href: "/vacancies", title: "Вакансии в офисе", text: "Минск, без опыта: от 1 300 до 3 000 Br." },
  { href: "/remote", title: "Удалёнка", text: "8 карточек в Беларуси и 197 на hh без опыта." },
  { href: "/courses", title: "Курсы", text: "Два платных Stepik, бесплатные Linux, сеть и SQL." },
  { href: "/materials", title: "Книга и ролики", text: "Одна книга про заявки и бесплатные разборы на YouTube." },
  { href: "/weeks", title: "12 недель", text: "Что делать каждую неделю и где ставить галочку." },
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <PageIntro
        kicker="Техподдержка · без опыта · 8 декабря 2026"
        title="Два курса закрывают работу первой и второй линии."
        text="Считайте обязанности инженера, не текст одной вакансии. Платно: L1 за 1 490 ₽ и Support L2 за 4 990–6 990 ₽. Бесплатно добиваются команды Linux, сеть и SQL. Сборка ПК, Cisco, 1С и курсы PowerShell для сисадмина в эту работу не входят."
      />

      <section className="grid gap-3 sm:grid-cols-2">
        {roleDuties.map((role) => (
          <article key={role.line} className="rounded-2xl bg-card px-4 py-4 ring-1 ring-foreground/10 sm:px-5">
            <h2 className="font-heading text-2xl">{role.line}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-6">
              {role.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-3xl">В каком порядке</h2>
        <ol className="space-y-3">
          {studyPath.map((step) => (
            <li key={step.n} className="rounded-2xl bg-card px-4 py-4 ring-1 ring-foreground/10 sm:px-5">
              <p className="text-sm text-muted-foreground">
                Шаг {step.n} · {step.time}
              </p>
              <h3 className="font-heading mt-1 text-2xl">{step.title}</h3>
              <p className="mt-2 leading-7">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="overflow-x-auto rounded-2xl bg-card ring-1 ring-foreground/10">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="px-4 py-3 text-left font-heading text-2xl">Какая обязанность чем закрывается</caption>
          <tbody>
            {coverage.map((row) => (
              <tr key={row.skill} className="border-t border-border">
                <th className="w-[40%] px-4 py-3 align-top font-medium">{row.skill}</th>
                <td className="px-4 py-3 align-top leading-6">{row.where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {pages.map((page) => (
          <Link key={page.href} href={page.href} className="rounded-2xl bg-card px-4 py-4 ring-1 ring-foreground/10">
            <h2 className="font-heading text-2xl">{page.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{page.text}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
