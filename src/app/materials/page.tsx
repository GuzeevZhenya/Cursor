import type { Metadata } from "next";
import { BookList, VideoList } from "@/components/support-cards";
import { PageIntro } from "@/components/page-intro";
import { supportReads, supportVideos } from "@/lib/support";

export const metadata: Metadata = {
  title: "Книга и ролики",
  description: "Что читать и смотреть параллельно курсам техподдержки.",
};

export default function MaterialsPage() {
  return (
    <div className="space-y-10">
      <PageIntro
        kicker="Рядом с курсами, не вместо них"
        title="Одна книга и три бесплатных видео."
        text="Отдельного учебника «техподдержка L1 с нуля» на Озоне поиск не открыл. Ниже книги, которые 8 декабря 2026 были в продаже на Литрес, у Cleverics, в Московском доме книги и Библио-Глобусе. Ролики на английском, субтитры включаются в YouTube."
      />
      <section className="space-y-3">
        <h2 className="font-heading text-3xl">Книги</h2>
        <BookList items={supportReads} />
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-3xl">YouTube</h2>
        <VideoList items={supportVideos} />
      </section>
    </div>
  );
}
