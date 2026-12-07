import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { courses, type CourseTrack } from "@/lib/plan";

export const metadata: Metadata = {
  title: "Курсы — Полгода до плана",
  description: "Какие курсы по Excel и планированию покупать, какие пройти бесплатно и какие пропустить.",
};

const groups: { track: CourseTrack; title: string; lead: string }[] = [
  {
    track: "main",
    title: "Купить",
    lead: "Этого хватает, чтобы закрыть Excel из текста вакансии. Доступ у Павлова на 100 дней, поэтому берите курс в ту неделю, когда садитесь его проходить.",
  },
  {
    track: "free",
    title: "Бесплатно и по делу",
    lead: "Лекториум — основной курс по планированию. Остальное дополняет, а не заменяет практику в файле.",
  },
  {
    track: "optional",
    title: "По желанию",
    lead: "Имеет смысл при ясном условии: английский для Coursera, желание преподавателя для Нетологии. Нетология вместо Павлова, не поверх.",
  },
  {
    track: "skip",
    title: "Не тратить на это полгода",
    lead: "Курсы живые и кому-то полезные. К этим двум вакансиям они пришиты плохо.",
  },
];

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <header className="max-w-3xl space-y-3">
        <h1 className="font-heading text-4xl">Курсы</h1>
        <p className="leading-7 text-muted-foreground">
          Цены Павлова сняты со страниц курсов 7 декабря 2026: 1 990 ₽ и 100 дней. У Нетологии и Coursera цена
          плавает, её смотрите перед оплатой. Ссылки ведут на страницы авторов, не на партнёрские витрины.
        </p>
      </header>
      {groups.map((group) => (
        <section key={group.track} className="space-y-3">
          <h2 className="font-heading text-2xl">{group.title}</h2>
          <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{group.lead}</p>
          <div className="grid gap-3">
            {courses
              .filter((course) => course.track === group.track)
              .map((course) => (
                <Card key={course.id}>
                  <CardHeader>
                    <Badge variant="secondary">{course.when}</Badge>
                    <CardTitle className="pt-2">{course.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{course.school}</p>
                    <p className="text-sm leading-6">{course.price}</p>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm leading-6">
                    <p>{course.why}</p>
                    <a
                      href={course.href}
                      className="underline underline-offset-4"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Открыть «{course.title}»
                    </a>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
