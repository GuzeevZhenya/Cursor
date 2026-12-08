import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { VacancyList } from "@/components/support-cards";
import { remoteVacancies } from "@/lib/support";

export const metadata: Metadata = {
  title: "Удалённая техподдержка",
  description: "Удалённые вакансии техподдержки в Беларуси и России.",
};

export default function RemotePage() {
  return (
    <div className="space-y-8">
      <PageIntro
        kicker="Беларусь и Россия · 8 декабря 2026"
        title="Удалёнка есть. Без опыта её мало, и часто это смены."
        text="На rabota.by фильтр «удалённо» дал 8 вакансий. На hh.ru по России с фильтрами «удалённо» и «без опыта» — 197, большая часть из них звонки. Ниже карточки, которые открыты целиком."
      />
      <VacancyList items={remoteVacancies} />
    </div>
  );
}
