/**
 * Собирает одну HTML-страницу, которая открывается с телефона без Node.js.
 * Запуск: npx tsx scripts/export-html.ts
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { courses, months, vacancies, weekCount } from "../src/lib/plan";
import { lessons, type LessonBlock } from "../src/lib/lessons";
import {
  belarusCourses,
  coverage,
  laterVacancies,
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

function esc(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function blocks(items: LessonBlock[]) {
  return items
    .map((block) => {
      if (block.kind === "h2") return `<h3>${esc(block.text)}</h3>`;
      if (block.kind === "p") return `<p>${esc(block.text)}</p>`;
      if (block.kind === "note") return `<p class="note">${esc(block.text)}</p>`;
      if (block.kind === "ul") return `<ul>${block.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
      if (block.kind === "formula") {
        return `<figure class="formula"><figcaption>${esc(block.title)}</figcaption><pre>${esc(block.text)}</pre></figure>`;
      }
      const head = block.headers.map((header) => `<th>${esc(header)}</th>`).join("");
      const body = block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
        .join("");
      return `<figure class="sheet"><figcaption>${esc(block.caption)}</figcaption><div class="scroll"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div></figure>`;
    })
    .join("");
}

const csvNames = ["sku.csv", "sales.csv", "opening-stock.csv", "capacity.csv", "bom.csv", "service-week8.csv"];
const files = csvNames.map((name) => ({
  name,
  text: readFileSync(resolve(root, "public/case", name), "utf8"),
}));

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Полгода до плана</title>
  <style>
    :root { color-scheme: light; --ink: #2a241c; --muted: #6d6256; --line: #e4d8c8; --paper: #f6f1e7; --card: #fffdf8; --rust: #8a3d22; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.55 "Segoe UI", "Helvetica Neue", sans-serif; }
    header, main { width: min(760px, 100%); margin: 0 auto; padding: 16px; }
    h1, h2, h3 { font-family: Georgia, "Times New Roman", serif; line-height: 1.2; font-weight: 600; }
    h1 { font-size: 2rem; margin: 0 0 8px; }
    h2 { font-size: 1.45rem; margin: 28px 0 8px; }
    h3 { font-size: 1.15rem; margin: 18px 0 8px; }
    p, li { margin: 0 0 10px; }
    a { color: var(--rust); }
    nav { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 4px; }
    nav a { background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 8px 12px; text-decoration: none; }
    .lead, .muted { color: var(--muted); }
    .card, details.week, article { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; margin: 12px 0; }
    .note { background: #f3e4d4; border-radius: 12px; padding: 10px 12px; }
    .formula { background: #2a241c; color: #f6f1e7; border-radius: 12px; padding: 10px 12px; }
    .formula figcaption, .sheet figcaption { color: #d9c7b4; font-size: 0.85rem; }
    .sheet figcaption { color: var(--muted); }
    pre { white-space: pre-wrap; margin: 6px 0 0; font-size: 0.95rem; }
    .scroll { overflow-x: auto; }
    table { border-collapse: collapse; width: 100%; min-width: 28rem; font-size: 0.92rem; }
    th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--line); vertical-align: top; }
    label.row { display: flex; gap: 10px; align-items: flex-start; font-weight: 600; }
    input { width: 1.2rem; height: 1.2rem; margin-top: 0.2rem; }
    .hours { font-weight: 400; color: var(--muted); }
    button { background: var(--rust); color: white; border: 0; border-radius: 999px; padding: 8px 12px; font: inherit; }
    .file { display: block; margin: 8px 0; }
  </style>
</head>
<body>
  <header>
    <p class="muted">Серволюкс · Минск · декабрь 2026 · копия для телефона</p>
    <h1>Полгода до плана</h1>
    <p class="lead">Страница открывается сама, Node.js не нужен. Галочки недель сохраняются в этом браузере.</p>
    <nav>
      <a href="#vacancies">Вакансии</a>
      <a href="#courses">Курсы</a>
      <a href="#weeks">Недели</a>
      <a href="#lessons">Уроки</a>
      <a href="#case">Кейс</a>
      <a href="tehpodderzhka.html">Техподдержка</a>
    </nav>
  </header>
  <main>
    <section id="vacancies">
      <h2>Вакансии</h2>
      ${vacancies
        .map(
          (vacancy) => `<article>
            <p class="muted">${esc(vacancy.published)}</p>
            <h3>${esc(vacancy.title)}</h3>
            <p>${esc(vacancy.company)}</p>
            <p>${esc(vacancy.meta)}</p>
            <ul>${vacancy.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
            <p><a href="${esc(vacancy.href)}">Текст на rabota.by</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="courses">
      <h2>Курсы</h2>
      <p>Два курса Павлова стоят около 4&nbsp;000&nbsp;₽. Лекториум бесплатный. Цены сверяйте на странице курса перед оплатой.</p>
      ${courses
        .map(
          (course) => `<article>
            <p class="muted">${esc(course.when)} · ${esc(course.price)}</p>
            <h3>${esc(course.title)}</h3>
            <p>${esc(course.school)}</p>
            <p>${esc(course.why)}</p>
            <p><a href="${esc(course.href)}">Открыть страницу курса</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="weeks">
      <h2>Двадцать четыре недели</h2>
      <p id="progress" class="muted">Отмечено 0 из ${weekCount}.</p>
      <p><button type="button" id="reset">Сбросить отметки</button></p>
      ${months
        .map(
          (month) => `<h3>${esc(month.title)}</h3><p class="muted">${esc(month.aim)}</p>${month.weeks
            .map(
              (week) => `<details class="week">
                <summary>${esc(week.title)} <span class="hours">${esc(week.hours)}</span></summary>
                <label class="row"><input type="checkbox" data-week="${esc(week.id)}"> Отметить неделю</label>
                <ul>${week.tasks.map((task) => `<li>${esc(task)}</li>`).join("")}</ul>
                <p><strong>Готово, когда: </strong>${esc(week.doneWhen)}</p>
              </details>`,
            )
            .join("")}`,
        )
        .join("")}
    </section>
    <section id="lessons">
      <h2>Уроки</h2>
      ${lessons
        .map(
          (lesson, index) => `<article id="lesson-${esc(lesson.slug)}">
            <p class="muted">${index + 1}. ${esc(lesson.minutes)}</p>
            <h3>${esc(lesson.title)}</h3>
            <p class="lead">${esc(lesson.summary)}</p>
            ${blocks(lesson.blocks)}
          </article>`,
        )
        .join("")}
    </section>
    <section id="case">
      <h2>Файлы для Excel</h2>
      <p>Нажмите на файл, он сохранится на телефон. Разделитель — точка с запятой. Правила расчёта и ключ — в уроках и в полной версии на компьютере.</p>
      <div id="files"></div>
    </section>
  </main>
  <script>
    const KEY = "polgoda-do-plana-weeks";
    const files = ${JSON.stringify(files)};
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
    const host = document.getElementById("files");
    files.forEach((file) => {
      const blob = new Blob([file.text], { type: "text/csv;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = file.name;
      link.textContent = file.name;
      link.className = "file";
      host.appendChild(link);
    });
  </script>
</body>
</html>
`;

const out = resolve(root, "polgoda-do-plana.html");
writeFileSync(out, html, "utf8");
writeFileSync("/opt/cursor/artifacts/polgoda-do-plana.html", html, "utf8");
console.log("wrote", out, html.length);

const takeOrder = ["buy", "free", "later", "skip"] as const;

const supportHtml = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Техподдержка — 12 недель</title>
  <style>
    :root { color-scheme: light; --ink: #2a241c; --muted: #6d6256; --line: #e4d8c8; --paper: #f6f1e7; --card: #fffdf8; --rust: #8a3d22; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font: 17px/1.55 "Segoe UI", "Helvetica Neue", sans-serif; }
    header, main { width: min(760px, 100%); margin: 0 auto; padding: 16px; }
    h1, h2, h3 { font-family: Georgia, "Times New Roman", serif; line-height: 1.2; font-weight: 600; }
    h1 { font-size: 2rem; margin: 0 0 8px; }
    h2 { font-size: 1.45rem; margin: 28px 0 8px; }
    h3 { font-size: 1.15rem; margin: 18px 0 8px; }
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
    <p class="muted">Беларусь · rabota.by · 8 декабря 2026 · файл для телефона</p>
    <h1>Техподдержка: L1, L2 и база Linux</h1>
    <p class="lead">Два платных курса, бесплатные Linux, сеть и SQL, книга и ролики. Галочки остаются в этом браузере.</p>
    <nav>
      <a href="#path">Порядок</a>
      <a href="#now">Вакансии</a>
      <a href="#remote">Удалёнка</a>
      <a href="#courses">Курсы</a>
      <a href="#belarus">Беларусь</a>
      <a href="#read">Книги</a>
      <a href="#watch">Видео</a>
      <a href="#weeks">Недели</a>
    </nav>
  </header>
  <main>
    <section id="path">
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
      <h2>Что из вакансии чем закрывается</h2>
      ${coverage
        .map(
          (row) => `<article>
            <h3>${esc(row.skill)}</h3>
            <p>${esc(row.where)}</p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="now">
      <h2>Куда откликаться сейчас</h2>
      <p>По запросу «инженер технической поддержки» в Беларуси 8 декабря 2026 было 26 вакансий. Ниже те, где в выдаче опыт не требуется. Полный текст перед откликом откройте на rabota.by: в списке видны оплата и пометка об опыте, не все обязанности.</p>
      ${supportVacancies
        .map(
          (vacancy) => `<article>
            <p class="muted">${esc(vacancy.pay)}</p>
            <h3>${esc(vacancy.title)}</h3>
            <p>${esc(vacancy.where)}</p>
            <p>${esc(vacancy.bar)}</p>
            <p>${esc(vacancy.note)}</p>
            <p><a href="${esc(vacancy.href)}">Карточка</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="remote">
      <h2>Удалённо</h2>
      <p>Беларусь, фильтр «удалённо», 8 вакансий на 8 декабря 2026. Россия, hh, «удалённо» и «без опыта»: 197 вакансий. Ниже разобранные карточки.</p>
      ${remoteVacancies
        .map(
          (vacancy) => `<article>
            <p class="muted">${esc(vacancy.pay)}</p>
            <h3>${esc(vacancy.title)}</h3>
            <p>${esc(vacancy.where)}</p>
            <p>${esc(vacancy.bar)}</p>
            <p>${esc(vacancy.note)}</p>
            <p><a href="${esc(vacancy.href)}">Карточка</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="later">
      <h2>Куда целиться после плана</h2>
      ${laterVacancies
        .map(
          (vacancy) => `<article>
            <h3>${esc(vacancy.title)}</h3>
            <p class="muted">${esc(vacancy.where)}</p>
            <p>${esc(vacancy.bar)}</p>
            <p>${esc(vacancy.note)}</p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="courses">
      <h2>Курсы</h2>
      <p>Цены каталога Stepik на 8 декабря 2026. Перед оплатой откройте страницу курса ещё раз.</p>
      ${takeOrder
        .map(
          (take) => `<h3>${takeTitles[take]}</h3>${supportCourses
            .filter((course) => course.take === take)
            .map(
              (course) => `<article>
                <p class="muted">${esc(course.when)} · ${esc(course.price)}</p>
                <h3>${esc(course.title)}</h3>
                <p>${esc(course.why)}</p>
                <p><a href="${esc(course.href)}">Страница курса</a></p>
              </article>`,
            )
            .join("")}`,
        )
        .join("")}
    </section>
    <section id="belarus">
      <h2>Курсы в Беларуси</h2>
      <p>Отдельной дешёвой техподдержки с нуля в IT-Academy и Belhard на эти даты нет.</p>
      ${belarusCourses
        .map(
          (course) => `<article>
            <p class="muted">${esc(course.when)} · ${esc(course.price)}</p>
            <h3>${esc(course.title)}</h3>
            <p>${esc(course.why)}</p>
            <p><a href="${esc(course.href)}">Страница школы</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="read">
      <h2>Книги</h2>
      ${supportReads
        .map(
          (book) => `<article>
            <p class="muted">${book.take === "read" ? "Прочитать" : "Не первая покупка"} · ${esc(book.price)}</p>
            <h3>${esc(book.title)}</h3>
            <p>${esc(book.why)}</p>
            <p><a href="${esc(book.href)}">Страница книги</a></p>
          </article>`,
        )
        .join("")}
    </section>
    <section id="watch">
      <h2>Видео</h2>
      <p>Разборы заявок на английском. Субтитры включаются в YouTube.</p>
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
      <p>Около 6–8 часов в неделю. Отклики на третьей неделе, курс первой линии на четвёртой.</p>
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

const supportOut = resolve(root, "tehpodderzhka.html");
writeFileSync(supportOut, supportHtml, "utf8");
writeFileSync("/opt/cursor/artifacts/tehpodderzhka.html", supportHtml, "utf8");
console.log("wrote", supportOut, supportHtml.length);
