import type { Metadata } from "next";
import { CourseList } from "@/components/support-cards";
import { PageIntro } from "@/components/page-intro";
import { belarusCourses, supportCourses, takeTitles } from "@/lib/support";

export const metadata: Metadata = {
  title: "Курсы техподдержки",
  description: "Что купить на Stepik для L1 и L2 и какие курсы в Беларуси не брать.",
};

const order = ["buy", "free", "later", "skip"] as const;

export default function CoursesPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        kicker="Stepik и школы Минска · 8 декабря 2026"
        title="На всю работу L1 и L2 платно два курса."
        text="Если смотреть обязанности линии, а не открытые карточки, корзина та же: L1 за 1 490 ₽ и Support L2. В L1 уже есть домен, Linux поддержки и скрипт под заявку. L2 закрывает лог, API, SQL и мониторинг. 8 декабря L2 в каталоге стоил 6 990 ₽, на странице было 4 990 ₽. Перед оплатой откройте цену ещё раз."
      />
      {order.map((take) => (
        <section key={take} className="space-y-3">
          <h2 className="font-heading text-3xl">{takeTitles[take]}</h2>
          <CourseList items={supportCourses.filter((course) => course.take === take)} />
        </section>
      ))}
      <section className="space-y-3">
        <h2 className="font-heading text-3xl">Школы в Беларуси</h2>
        <p className="max-w-3xl text-muted-foreground">
          Отдельной дешёвой техподдержки с нуля в IT-Academy и Belhard нет. Живой Linux за 1 120 Br смотрите
          после бесплатного Stepik, не вместо него.
        </p>
        <CourseList items={belarusCourses} />
      </section>
    </div>
  );
}
