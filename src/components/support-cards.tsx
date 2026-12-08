import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SupportCourse, SupportRead, SupportVacancy, SupportVideo } from "@/lib/support";

export function VacancyList({ items }: { items: SupportVacancy[] }) {
  return (
    <div className="grid gap-3">
      {items.map((vacancy) => (
        <Card key={vacancy.href}>
          <CardHeader>
            <p className="text-sm leading-6 font-medium">{vacancy.pay}</p>
            <CardTitle className="pt-1 text-xl">{vacancy.title}</CardTitle>
            <p className="text-sm text-muted-foreground">{vacancy.where}</p>
          </CardHeader>
          <CardContent className="space-y-2 text-sm leading-6">
            <p>{vacancy.bar}</p>
            <p>{vacancy.note}</p>
            <a className="underline underline-offset-4" href={vacancy.href} target="_blank" rel="noopener noreferrer">
              Карточка
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function CourseList({ items }: { items: SupportCourse[] }) {
  return (
    <div className="grid gap-3">
      {items.map((course) => (
        <Card key={course.href + course.title}>
          <CardHeader>
            <p className="text-sm text-muted-foreground">{course.when}</p>
            <CardTitle className="pt-1 text-xl">{course.title}</CardTitle>
            <p className="text-sm leading-6">{course.price}</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6">
            <p>{course.why}</p>
            <a className="underline underline-offset-4" href={course.href} target="_blank" rel="noopener noreferrer">
              Открыть
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function BookList({ items }: { items: SupportRead[] }) {
  return (
    <div className="grid gap-3">
      {items.map((book) => (
        <Card key={book.href}>
          <CardHeader>
            <p className="text-sm text-muted-foreground">
              {book.take === "read" ? "Имеет смысл" : book.take === "extra" ? "Бумага сверх бесплатного курса" : "Не покупать сейчас"}
            </p>
            <CardTitle className="pt-1 text-xl">{book.title}</CardTitle>
            <p className="text-sm leading-6">{book.price}</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6">
            <p>{book.why}</p>
            <a className="underline underline-offset-4" href={book.href} target="_blank" rel="noopener noreferrer">
              Страница книги
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function VideoList({ items }: { items: SupportVideo[] }) {
  return (
    <div className="grid gap-3">
      {items.map((video) => (
        <Card key={video.href}>
          <CardHeader>
            <CardTitle className="text-xl">{video.title}</CardTitle>
            <p className="text-sm leading-6 text-muted-foreground">{video.note}</p>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-6">
            <p>{video.why}</p>
            <a className="underline underline-offset-4" href={video.href} target="_blank" rel="noopener noreferrer">
              Открыть
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
