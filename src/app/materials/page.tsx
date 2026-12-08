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
        text="Книга объясняет, чем заявка отличается от инцидента. Ролики на английском, субтитры включаются в YouTube. Сертификат ITIL не нужен."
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
