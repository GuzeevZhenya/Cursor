import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { SupportBoard } from "@/components/support-board";

export const metadata: Metadata = {
  title: "12 недель",
  description: "Понедельный план техподдержки: L1, Linux, сеть и L2.",
};

export default function WeeksPage() {
  return (
    <div className="space-y-8">
      <PageIntro
        kicker="6–8 часов в неделю"
        title="Двенадцать недель, отклики с третьей."
        text="L1 идёт с первой недели, Linux и сеть в середине, курс L2 с седьмой. Галочки остаются в этом браузере."
      />
      <SupportBoard />
    </div>
  );
}
