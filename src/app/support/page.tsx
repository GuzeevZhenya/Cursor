import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SupportBoard } from "@/components/support-board";
import { laterVacancies, supportCourses, supportVacancies } from "@/lib/support";

export const metadata: Metadata = {
  title: "Техподдержка — Полгода до плана",
  description: "Курсы Stepik и 12 недель до вакансий технической поддержки в Беларуси.",
};

const order = ["buy", "free", "skip"] as const;
const titles = {
  buy: "Купить один",
  free: "Пройти бесплатно",
  skip: "Не покупать",
};

export default function SupportPage() {
  return (
    <div className="space-y-10">
      <header className="max-w-3xl space-y-3">
        <p className="text-sm tracking-wide text-muted-foreground uppercase">Беларусь · rabota.by · 8 декабря 2026</p>
        <h1 className="font-heading text-4xl leading-tight">Инженер техподдержки: одна покупка и двенадцать недель</h1>
        <p className="text-lg leading-8 text-muted-foreground">
          По запросу «инженер технической поддержки» в Беларуси 8 декабря 2026 открыто 26 вакансий. Шесть из
          разобранных карточек берут без опыта: от 1 300 Br на телефоне до 3 000 Br в кассовой поддержке.
          Вторая линия с Linux, SQL и API начинается позже. Диплом инженера-программиста для входа уже
          достаточен. Сертификат за 30 тысяч вакансию не открывает.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-heading text-3xl">Куда откликаться сейчас</h2>
        <div className="grid gap-3">
          {supportVacancies.map((vacancy) => (
            <Card key={vacancy.title + vacancy.where}>
              <CardHeader>
                <p className="text-sm font-medium">{vacancy.pay}</p>
                <CardTitle className="pt-2">{vacancy.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{vacancy.where}</p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm leading-6">
                <p>{vacancy.bar}</p>
                <p>{vacancy.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Карточки сняты с выдачи rabota.by. У Туссона текст сверен с описанием вакансии кассового сопровождения.
          У остальных в открытом списке видны оплата и пометка об опыте, полный текст перед откликом нужно открыть
          на сайте.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-3xl">Куда целиться после плана</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {laterVacancies.map((vacancy) => (
            <Card key={vacancy.title}>
              <CardHeader>
                <CardTitle>{vacancy.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{vacancy.where}</p>
              </CardHeader>
              <CardContent className="space-y-2 text-sm leading-6">
                <p>{vacancy.bar}</p>
                <p>{vacancy.note}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-heading text-3xl">Курсы на Stepik</h2>
        {order.map((take) => (
          <div key={take} className="space-y-3">
            <h3 className="font-heading text-2xl">{titles[take]}</h3>
            {supportCourses
              .filter((course) => course.take === take)
              .map((course) => (
                <Card key={course.href}>
                  <CardHeader>
                    <p className="text-sm text-muted-foreground">{course.when}</p>
                    <CardTitle className="pt-2">{course.title}</CardTitle>
                    <p className="text-sm leading-6">{course.price}</p>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm leading-6">
                    <p>{course.why}</p>
                    <a href={course.href} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                      Страница курса
                    </a>
                  </CardContent>
                </Card>
              ))}
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-3xl">Двенадцать недель</h2>
        <p className="max-w-3xl text-muted-foreground">
          Около 6–8 часов в неделю. Отклики идут на третьей неделе, покупка курса — на седьмой. Первая линия
          учит быстрее любого введения в заявки, поэтому ждать конца плана, чтобы отправить резюме, не нужно.
        </p>
        <SupportBoard />
      </section>
    </div>
  );
}
