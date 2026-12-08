/**
 * Одна HTML-страница техподдержки для телефона, без Node.js.
 * Запуск: npx tsx scripts/export-html.ts
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  belarusCourses,
  coverage,
  laterVacancies,
  roleDuties,
  remoteVacancies,
  studyPath,
  supportCourses,
  supportReads,
  supportVacancies,
  supportVideos,
  supportWeekCount,
  supportWeeks,
  takeTitles,
} from "../src/lib/support";

const root = resolve(import.meta.dirname, "..");
const takeOrder = ["buy", "free", "later", "skip"] as const;

function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function courseCard(course: { when: string; price: string; title: string; why: string; href: string }) {
  return `<article>
    <p class="muted">${esc(course.when)} · ${esc(course.price)}</p>
    <h3>${esc(course.title)}</h3>
    <p>${esc(course.why)}</p>
    <p><a href="${esc(course.href)}">Открыть</a></p>
  </article>`;
}

function vacancyCard(vacancy: { pay: string; title: string; where: string; bar: string; note: string; href: string }) {
  return `<article>
    <p class="muted">${esc(vacancy.pay)}</p>
    <h3>${esc(vacancy.title)}</h3>
    <p>${esc(vacancy.where)}</p>
    <p>${esc(vacancy.bar)}</p>
    <p>${esc(vacancy.note)}</p>
    <p><a href="${esc(vacancy.href)}">Карточка</a></p>
  </article>`;
}

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Техподдержка с нуля</title>
  <style>
    :root { color-scheme: light; --ink: #2a241c; --muted: #6d6256; --line: #e4d8c8; --paper: #f6f1e7; --card: #fffdf8; --rust: #8a3d22; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.55 "Segoe UI", "Helvetica Neue", sans-serif; }
    header, main { width: min(760px, 100%); margin: 0 auto; padding: 16px; }
    h1, h2, h3 { font-family: Georgia, "Times New Roman", serif; line-height: 1.2; font-weight: 600; }
    h1 { font-size: 2rem; margin: 0 0 8px; }
    h2 { font-size: 1.45rem; margin: 28px 0 8px; }
    h3 { font-size: 1.15rem; margin: 0 0 8px; }
    p, li { margin: 0 0 10px; }
    a { color: var(--rust); }
    nav { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 4px; }
    nav a { background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 8px 12px; text-decoration: none; }
    .lead, .muted { color: var(--muted); }
    article, details.week { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; margin: 12px 0; }
    label.row { display: flex; gap: 10px; align-items: flex-start; font-weight: 600; }
    input { width: 1.2rem; height: 1.2rem; margin-top: 0.2rem; }
    .hours { font-weight: 400; color: var(--muted); }
    button { background: var(--rust); color: white; border: 0; border-radius: 999px; padding: 8px 12px; font: inherit; }
  </style>
</head>
<body>
  <header>
    <p class="muted">Техподдержка · 8 декабря 2026 · файл для телефона</p>
    <h1>L1, L2 и база Linux</h1>
    <p class="lead">Два платных курса на обязанности L1 и L2. Linux, сеть и SQL бесплатно. Галочки остаются в этом браузере.</p>
    <nav>
      <a href="#path">Порядок</a>
      <a href="#jobs">Вакансии</a>
      <a href="#remote">Удалёнка</a>
      <a href="#courses">Курсы</a>
      <a href="#read">Книга</a>
      <a href="#watch">Видео</a>
      <a href="#weeks">Недели</a>
    </nav>
  </header>
  <main>
    <section id="path">
      <h2>Что делает инженер</h2>
      ${roleDuties
        .map(
          (role) => `<article>
            <h3>${esc(role.line)}</h3>
            <ul>${role.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
          </article>`,
        )
        .join("")}
      <h2>В каком порядке учить</h2>
      ${studyPath
        .map(
          (step) => `<article>
            <p class="muted">Шаг ${esc(step.n)} · ${esc(step.time)}</p>
            <h3>${esc(step.title)}</h3>
            <p>${esc(step.text)}</p>
          </article>`,
        )
        .join("")}
      <h2>Какая обязанность чем закрывается</h2>
      ${coverage.map((row) => `<article><h3>${esc(row.skill)}</h3><p>${esc(row.where)}</p></article>`).join("")}
    </section>
    <section id="jobs">
      <h2>Офис, без опыта</h2>
      ${supportVacancies.map(vacancyCard).join("")}
      ${laterVacancies.map((vacancy) => `<p class="muted">${esc(vacancy.title)}. ${esc(vacancy.note)}</p>`).join("")}
    </section>
    <section id="remote">
      <h2>Удалёнка</h2>
      <p>Беларусь, фильтр «удалённо»: 8 вакансий. Россия, hh, «удалённо» и «без опыта»: 197. Ниже разобранные карточки.</p>
      ${remoteVacancies.map(vacancyCard).join("")}
    </section>
    <section id="courses">
      <h2>Курсы</h2>
      <p>На обязанности L1 и L2 оплачиваются два курса. Цены каталога Stepik на 8 декабря 2026, перед оплатой откройте страницу ещё раз.</p>
      ${takeOrder
        .map(
          (take) =>
            `<h2>${takeTitles[take]}</h2>${supportCourses
              .filter((course) => course.take === take)
              .map(courseCard)
              .join("")}`,
        )
        .join("")}
      <h2>Школы в Беларуси</h2>
      ${belarusCourses.map(courseCard).join("")}
    </section>
    <section id="read">
      <h2>Книги</h2>
      ${supportReads
        .map(
          (book) => `<article>
            <p class="muted">${book.take === "read" ? "Имеет смысл" : book.take === "extra" ? "Бумага сверх бесплатного курса" : "Не покупать сейчас"} · ${esc(book.price)}</p>
            <h3>${esc(book.title)}</h3>
            <p>${esc(book.why)}</p>
            <p><a href="${esc(book.href)}">Страница книги</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="watch">
      <h2>Видео</h2>
      ${supportVideos
        .map(
          (video) => `<article>
            <h3>${esc(video.title)}</h3>
            <p class="muted">${esc(video.note)}</p>
            <p>${esc(video.why)}</p>
            <p><a href="${esc(video.href)}">Открыть</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="weeks">
      <h2>Двенадцать недель</h2>
      <p id="progress" class="muted">Отмечено 0 из ${supportWeekCount}.</p>
      <p><button type="button" id="reset">Сбросить отметки</button></p>
      ${supportWeeks
        .map(
          (week) => `<details class="week">
            <summary>${esc(week.title)} <span class="hours">${esc(week.hours)}</span></summary>
            <label class="row"><input type="checkbox" data-week="${esc(week.id)}"> Отметить неделю</label>
            <ul>${week.tasks.map((task) => `<li>${esc(task)}</li>`).join("")}</ul>
            <p><strong>Готово, когда: </strong>${esc(week.doneWhen)}</p>
          </details>`,
        )
        .join("")}
    </section>
  </main>
  <script>
    const KEY = "support-weeks-v1";
    const progress = document.getElementById("progress");
    const boxes = [...document.querySelectorAll("[data-week]")];
    function read() {
      try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
    }
    function write(ids) { localStorage.setItem(KEY, JSON.stringify(ids)); }
    function paint() {
      const ids = new Set(read());
      boxes.forEach((box) => { box.checked = ids.has(box.dataset.week); });
      progress.textContent = "Отмечено " + ids.size + " из " + boxes.length + ".";
    }
    boxes.forEach((box) => box.addEventListener("change", () => {
      const ids = new Set(read());
      if (box.checked) ids.add(box.dataset.week); else ids.delete(box.dataset.week);
      write([...ids]);
      paint();
    }));
    document.getElementById("reset").addEventListener("click", () => { localStorage.removeItem(KEY); paint(); });
    paint();
  </script>
</body>
</html>
`;

const out = resolve(root, "tehpodderzhka.html");
writeFileSync(out, html, "utf8");
writeFileSync("/opt/cursor/artifacts/tehpodderzhka.html", html, "utf8");
console.log("wrote", out, html.length);
