import type { Metadata } from "next";
import { caseAnswers } from "@/lib/case-answers";

export const metadata: Metadata = {
  title: "Учебный кейс — Полгода до плана",
  description: "Файлы и правила недельного плана для учебного цеха: прогноз, мощность, сырьё и сервис.",
};

const files = [
  ["sku.csv", "Справочник: название, категория, линия, срок годности"],
  ["sales.csv", "Продажи 8 недель по трём регионам, 288 строк"],
  ["opening-stock.csv", "Остаток готовой продукции на утро планируемой недели"],
  ["capacity.csv", "Мощность линий, кг в неделю"],
  ["bom.csv", "Норма сырья на килограмм готового. Учебные коэффициенты"],
  ["service-week8.csv", "Заказ и отгрузка за неделю 8"],
];

function kg(value: number) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

export default function PracticePage() {
  const service = new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(caseAnswers.serviceLevel * 100);

  return (
    <div className="max-w-3xl space-y-8">
      <header className="space-y-3">
        <h1 className="font-heading text-4xl">Учебный цех на одну неделю</h1>
        <p className="leading-7 text-muted-foreground">
          Вымышленный завод с птицей, колбасой и молочкой. Цифры не из Серволюкса и не годятся как факт о
          компании. Они годятся, чтобы проверить, что формула считает то же, что и ключ. Планируемая неделя
          начинается {caseAnswers.planWeekStart}.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl">Файлы</h2>
        <p className="text-sm leading-6">
          Разделитель — точка с запятой, дробь в нормах — через запятую, кодировка UTF-8. Русский Excel обычно
          открывает такой файл колонками. Если всё склеилось в один столбец: Данные → Текст по столбцам →
          точка с запятой.
        </p>
        <ul className="divide-y divide-border rounded-2xl bg-card ring-1 ring-foreground/10">
          {files.map(([name, about]) => (
            <li key={name} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between">
              <a className="font-medium underline underline-offset-4" href={`/case/${name}`}>
                {name}
              </a>
              <span className="text-sm text-muted-foreground">{about}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl">Правила, по которым собран ключ</h2>
        <ol className="list-decimal space-y-3 pl-5 leading-7">
          <li>
            Продажи SKU за неделю — сумма трёх регионов. Прогноз — ОКРУГЛ от среднего четырёх последних
            недель без акции. Акция в файле помечена promo = 1: это неделя {caseAnswers.promoWeek} и только
            категория «{caseAnswers.promoCategory}». Для колбасы вместо неё в среднее входит неделя 4.
          </li>
          <li>
            Страховой запас в днях: срок годности до 10 включительно — 3 дня, до 20 включительно — 5 дней,
            дальше — 7 дней. Килограммы: ОКРУГЛ(прогноз / 7 × дни; 0).
          </li>
          <li>
            Остаток берите из opening-stock.csv. План без мощности = МАКС(0; прогноз + страховой − остаток).
          </li>
          <li>
            Если сумма плана по линии не выше мощности, оставляете её. Если выше — каждый SKU умножаете на
            мощность / сумму и округляете. Разницу до ровно мощности добавляете к SKU с самым большим планом
            без ограничений.
          </li>
          <li>
            Сырьё = ОКРУГЛ(план после мощности × норма; 0). Одинаковые материалы складываете. Сервис = сумма
            отгруженного / сумма заказанного за неделю 8.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-2xl">Короткие проверки, пока ключ закрыт</h2>
        <ul className="list-disc space-y-2 pl-5 leading-7">
          <li>Все продажи за 8 недель: {kg(caseAnswers.salesKg)} кг.</li>
          <li>Филе P01, неделя 3, только Минск: 432 кг.</li>
          <li>Прогноз филе: {kg(caseAnswers.skus[0].forecast)} кг. План филе без резки и после неё совпадает: {kg(caseAnswers.skus[0].constrained)} кг.</li>
          <li>
            Сервис недели 8: {kg(caseAnswers.serviceShippedKg)} / {kg(caseAnswers.serviceOrderedKg)} = {service}%.
          </li>
        </ul>
      </section>

      <section>
        <details className="rounded-2xl bg-card ring-1 ring-foreground/10">
          <summary className="cursor-pointer px-4 py-4 font-medium">Показать ключ целиком</summary>
          <div className="space-y-6 border-t border-border px-4 py-4">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[40rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    {["SKU", "Прогноз", "Страховой", "Остаток", "Без мощности", "План"].map((header) => (
                      <th key={header} className="px-2 py-2 font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {caseAnswers.skus.map((sku) => (
                    <tr key={sku.code} className="border-b border-border/70">
                      <td className="px-2 py-2">
                        {sku.code} · {sku.name}
                      </td>
                      <td className="px-2 py-2">{kg(sku.forecast)}</td>
                      <td className="px-2 py-2">{kg(sku.safety)}</td>
                      <td className="px-2 py-2">{kg(sku.opening)}</td>
                      <td className="px-2 py-2">{kg(sku.unconstrained)}</td>
                      <td className="px-2 py-2">{kg(sku.constrained)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    {["Линия", "Без мощности", "Мощность", "План"].map((header) => (
                      <th key={header} className="px-2 py-2 font-medium">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {caseAnswers.lines.map((line) => (
                    <tr key={line.line} className="border-b border-border/70">
                      <td className="px-2 py-2">{line.line}</td>
                      <td className="px-2 py-2">{kg(line.unconstrained)}</td>
                      <td className="px-2 py-2">{kg(line.capacity)}</td>
                      <td className="px-2 py-2">{kg(line.constrained)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="text-sm leading-6">
              {caseAnswers.materials.map((material) => (
                <li key={material.material}>
                  {material.material}: {kg(material.kg)} кг
                </li>
              ))}
            </ul>
          </div>
        </details>
      </section>
    </div>
  );
}
