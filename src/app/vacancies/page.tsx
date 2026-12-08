import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { VacancyList } from "@/components/support-cards";
import { laterVacancies, supportVacancies } from "@/lib/support";

export const metadata: Metadata = {
  title: "Вакансии в офисе",
  description: "Техподдержка в Беларуси без опыта: Туссон, Навитеч, БайТехСервис.",
};

export default function VacanciesPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        kicker="rabota.by · 8 декабря 2026"
        title="Куда откликаться в офис, не дожидаясь сертификата"
        text="По запросу «инженер технической поддержки» в Беларуси было 26 вакансий. Ниже те, где опыт не требуется. Полный текст перед откликом откройте на сайте: карточки меняются."
      />
      <VacancyList items={supportVacancies} />
      <div className="max-w-3xl space-y-2 text-sm leading-6 text-muted-foreground">
        {laterVacancies.map((vacancy) => (
          <p key={vacancy.title}>
            {vacancy.title}. {vacancy.note}
          </p>
        ))}
      </div>
    </div>
  );
}
