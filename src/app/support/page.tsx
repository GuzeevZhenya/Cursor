import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SupportBoard } from "@/components/support-board";
import {
  belarusCourses,
  laterVacancies,
  coverage,
  remoteVacancies,
  studyPath,
  supportCourses,
  supportReads,
  supportVacancies,
  supportVideos,
  takeTitles,
} from "@/lib/support";

export const metadata: Metadata = {
  title: "Техподдержка: L1, L2 и Linux",
  description: "Порядок учёбы, курсы, вакансии Беларуси и удалёнки, книги и видео.",
};

const order = ["buy", "free", "later", "skip"] as const;

export default function SupportPage() {
  return (
    <div className="space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="text-sm tracking-wide text-muted-foreground uppercase">Первая линия · без опыта · 8 декабря 2026</p>
        <h1 className="font-heading text-4xl leading-tight sm:text-5xl">
          Два платных курса, база Linux и сеть. Этого хватает на вакансию.
        </h1>
        <p className="text-lg leading-8 text-muted-foreground">
          Диплом инженера-программиста для входа уже подходит. Для вакансий первой и второй линии хватает двух
          курсов Stepik: L1 за 1 490 ₽ и Support L2 за 4 990–6 990 ₽. Вместе около 6 500–8 500 ₽. Cisco,
          PowerShell, 1С и профессия за 29 990 ₽ в эту пару не входят.
        </p>
        <nav className="flex flex-wrap gap-2 text-sm">
          {[
            ["#path", "Порядок"],
            ["#jobs", "Вакансии"],
            ["#remote", "Удалёнка"],
            ["#buy", "Что купить"],
            ["#belarus", "Беларусь"],
            ["#read", "Книги"],
            ["#watch", "Видео"],
            ["#weeks", "12 недель"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="rounded-full bg-card px-3 py-1.5 ring-1 ring-foreground/10">
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="path" className="space-y-4">
        <h2 className="font-heading text-3xl">В каком порядке учить</h2>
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
        <div className="overflow-x-auto rounded-2xl bg-card ring-1 ring-foreground/10">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="px-4 py-3 text-left font-heading text-2xl">Что из вакансии чем закрывается</caption>
            <tbody>
              {coverage.map((row) => (
                <tr key={row.skill} className="border-t border-border">
                  <th className="w-[40%] px-4 py-3 align-top font-medium">{row.skill}</th>
                  <td className="px-4 py-3 align-top leading-6">{row.where}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="jobs" className="space-y-4">
        <h2 className="font-heading text-3xl">Куда откликаться, пока курса ещё нет</h2>
        <div className="grid gap-3">
          {supportVacancies.map((vacancy) => (
            <Card key={vacancy.href}>
              <CardHeader>
                <p className="text-sm leading-6 font-medium">{vacancy.pay}</p>
                <CardTitle className="pt-1 text-xl">{vacancy.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{vacancy.where}</p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm leading-6">
                <p>{vacancy.bar}</p>
                <p>{vacancy.note}</p>
                <a className="underline underline-offset-4" href={vacancy.href} target="_blank" rel="noopener noreferrer">
                  Карточка на rabota.by
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
        <h2 id="remote" className="font-heading text-3xl">Удалённо: Беларусь и Россия</h2>
        <p className="max-w-3xl text-muted-foreground">
          На rabota.by 8 декабря фильтр «удалённо» по названию «технической поддержки» дал 8 вакансий в
          Беларуси. На hh.ru по России с фильтрами «удалённо» и «без опыта» — 197. Ниже те карточки, которые
          открыты целиком, а не весь список call-центра.
        </p>
        <div className="grid gap-3">
          {remoteVacancies.map((vacancy) => (
            <Card key={vacancy.href}>
              <CardHeader>
                <p className="text-sm leading-6 font-medium">{vacancy.pay}</p>
                <CardTitle className="pt-1 text-xl">{vacancy.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{vacancy.where}</p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm leading-6">
                <p>{vacancy.bar}</p>
                <p>{vacancy.note}</p>
                <a className="underline underline-offset-4" href={vacancy.href} target="_blank" rel="noopener noreferrer">
                  Карточка
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
        {laterVacancies.map((vacancy) => (
          <p key={vacancy.title} className="max-w-3xl text-sm leading-6 text-muted-foreground">
            {vacancy.title}: {vacancy.note}
          </p>
        ))}
      </section>

      <section id="buy" className="space-y-8">
        <div className="max-w-3xl space-y-2">
          <h2 className="font-heading text-3xl">Курсы Stepik, которые вы прислали</h2>
          <p className="text-muted-foreground">
            Цены сняты с каталога Stepik 8 декабря 2026. На странице курса скидка может отличаться. Перед
            оплатой откройте программу ещё раз.
          </p>
        </div>
        {order.map((take) => (
          <div key={take} className="space-y-3">
            <h3 className="font-heading text-2xl">{takeTitles[take]}</h3>
            {supportCourses
              .filter((course) => course.take === take)
              .map((course) => (
                <Card key={course.href}>
                  <CardHeader>
                    <p className="text-sm text-muted-foreground">{course.when}</p>
                    <CardTitle className="pt-1 text-xl">{course.title}</CardTitle>
                    <p className="text-sm leading-6">{course.price}</p>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm leading-6">
                    <p>{course.why}</p>
                    <a className="underline underline-offset-4" href={course.href} target="_blank" rel="noopener noreferrer">
                      Страница курса
                    </a>
                  </CardContent>
                </Card>
              ))}
          </div>
        ))}
      </section>

      <section id="belarus" className="space-y-3">
        <h2 className="font-heading text-3xl">Курсы в Беларуси</h2>
        <p className="max-w-3xl text-muted-foreground">
          Отдельной дешёвой «техподдержки с нуля» в IT-Academy и Belhard на эти даты нет. Ближний живой курс —
          Linux. Его имеет смысл смотреть после бесплатного Stepik, не вместо курса заявок.
        </p>
        {belarusCourses.map((course) => (
          <Card key={course.title}>
            <CardHeader>
              <p className="text-sm text-muted-foreground">{course.when}</p>
              <CardTitle className="pt-1 text-xl">{course.title}</CardTitle>
              <p className="text-sm leading-6">{course.price}</p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <p>{course.why}</p>
              <a className="underline underline-offset-4" href={course.href} target="_blank" rel="noopener noreferrer">
                Страница школы
              </a>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="read" className="space-y-3">
        <h2 className="font-heading text-3xl">Что почитать</h2>
        <p className="max-w-3xl text-muted-foreground">
          Книга не заменяет пять написанных заявок. Сертификат ITIL для первой линии не нужен.
        </p>
        {supportReads.map((book) => (
          <Card key={book.href}>
            <CardHeader>
              <p className="text-sm text-muted-foreground">{book.take === "read" ? "Одна книга, если хотите бумагу" : "Не первая покупка"}</p>
              <CardTitle className="pt-1 text-xl">{book.title}</CardTitle>
              <p className="text-sm leading-6">{book.price}</p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <p>{book.why}</p>
              <a className="underline underline-offset-4" href={book.href} target="_blank" rel="noopener noreferrer">
                Страница книги
              </a>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="watch" className="space-y-3">
        <h2 className="font-heading text-3xl">Что смотреть</h2>
        <p className="max-w-3xl text-muted-foreground">
          Нормальные бесплатные разборы заявок сейчас на английском. Субтитры включаются в YouTube. Русский
          запасной путь — курс Google на Coursera из списка выше.
        </p>
        {supportVideos.map((video) => (
          <Card key={video.href}>
            <CardHeader>
              <CardTitle className="text-xl">{video.title}</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">{video.note}</p>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <p>{video.why}</p>
              <a className="underline underline-offset-4" href={video.href} target="_blank" rel="noopener noreferrer">
                Открыть
              </a>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="weeks" className="space-y-4">
        <h2 className="font-heading text-3xl">Двенадцать недель</h2>
        <p className="max-w-3xl text-muted-foreground">
          Около 6–8 часов в неделю. Отклики на третьей неделе. Курс L1 — на четвёртой, и дальше план идёт по
          его темпу, а не по спешке к Grafana.
        </p>
        <SupportBoard />
      </section>
    </div>
  );
}
