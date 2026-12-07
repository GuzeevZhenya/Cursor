import type { Metadata } from "next";
import { WeekBoard } from "@/components/week-board";

export const metadata: Metadata = {
  title: "24 недели — Полгода до плана",
  description: "Понедельный маршрут к вакансии специалиста по планированию производства.",
};

export default function PlanPage() {
  return (
    <div className="space-y-6">
      <header className="max-w-3xl space-y-3">
        <h1 className="font-heading text-4xl">Двадцать четыре недели</h1>
        <p className="leading-7 text-muted-foreground">
          Нагрузка 6–8 часов в неделю. Если есть больше времени, две недели можно закрыть за одну, порядок
          лучше не ломать: формулы, потом сводные, потом язык планирования, потом свой файл. Отклик на
          вакансию имеет смысл уже после второго месяца, не обязательно в июне.
        </p>
      </header>
      <WeekBoard />
    </div>
  );
}
