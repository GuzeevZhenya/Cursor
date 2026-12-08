import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { vacancies } from "@/lib/plan";

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="max-w-3xl space-y-4">
        <p className="text-sm tracking-wide text-muted-foreground uppercase">Серволюкс · Минск · декабрь 2026</p>
        <h1 className="font-heading text-4xl leading-tight sm:text-5xl">
          До вакансии планировщика дотягивает не диплом логиста, а неделя, посчитанная в Excel.
        </h1>
        <p className="text-lg leading-8 text-muted-foreground">
          Три ссылки с rabota.by ведут в одну компанию и на две разные работы. Планировщику производства
          нужен Excel и понимание плана, запаса и сырья. Мерчендайзеру нужна машина. Ниже маршрут на шесть
          месяцев при 6–8 часах в неделю: два коротких платных курса, один бесплатный университетский и свой
          файл, который можно открыть на собеседовании.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button nativeButton={false} className="h-11 px-4" render={<Link href="/plan" />}>
            Открыть 24 недели
          </Button>
          <Button nativeButton={false} variant="outline" className="h-11 px-4" render={<Link href="/courses" />}>
            Что покупать
          </Button>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {vacancies.map((vacancy) => (
          <Card key={vacancy.id}>
            <CardHeader>
              <Badge variant="outline">{vacancy.published}</Badge>
              <CardTitle className="pt-2 text-xl">{vacancy.title}</CardTitle>
              <p className="text-muted-foreground">{vacancy.company}</p>
              <p className="text-sm">{vacancy.meta}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="list-disc space-y-2 pl-4 text-sm leading-6">
                {vacancy.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href={vacancy.href} className="text-sm underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                Текст на rabota.by
              </a>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Бюджет, который имеет смысл</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-6">
            <p>Два курса Николая Павлова: функции и сводные. По 1 990 ₽, доступ 100 дней. Итого около 4 000 ₽.</p>
            <p>Теория планирования — бесплатный курс «Логистика» на Лекториуме, Политех.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Если хотите преподавателя</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6">
            Нетология «Excel: от основ до анализа данных» заменяет оба курса Павлова, а не дополняет их. Там
            же Power Query, которого вакансия не требует. Цену смотрите на странице школы.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Чего не покупать</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6">
            Курс про доставку из Китая, диплом переподготовки логиста на сотни часов и 1С «на всякий случай».
            Вакансия этого не просит, а полгода уйдут мимо файла.
          </CardContent>
        </Card>
      </section>

      <section className="max-w-3xl space-y-3">
        <h2 className="font-heading text-3xl">Как пользоваться</h2>
        <ol className="list-decimal space-y-2 pl-5 leading-7">
          <li>Прочитайте урок «Куда из этих трёх ссылок целиться», чтобы не учить продажи вместо плана.</li>
          <li>Отмечайте недели. Галочки хранятся в браузере, аккаунт не нужен.</li>
          <li>С четвертого месяца сверяйте Excel с ключом на странице «Кейс». Цифры учебные, это не данные Серволюкса.</li>
          <li>На шестом месяце откликайтесь своим файлом. Контрольные суммы с этого сайта в письмо не копируйте.</li>
        </ol>
        <Button nativeButton={false} variant="secondary" className="h-11 px-4" render={<Link href="/learn/kuda" />}>
          Начать с разбора вакансий
        </Button>
      </section>

      <section className="max-w-3xl space-y-3 rounded-2xl bg-card px-5 py-5 ring-1 ring-foreground/10">
        <h2 className="font-heading text-3xl">Второй маршрут: техподдержка</h2>
        <p className="leading-7 text-muted-foreground">
          Если целиться не в план производства, а в инженера технической поддержки, в Беларуси есть вакансии без
          опыта на 1 300–3 000 Br. Покупать имеет смысл один курс Stepik на вторую линию, около 4 990 ₽. План на
          12 недель и список вакансий — отдельной страницей.
        </p>
        <Button nativeButton={false} className="h-11 px-4" render={<Link href="/support" />}>
          План по техподдержке
        </Button>
      </section>
    </div>
  );
}
