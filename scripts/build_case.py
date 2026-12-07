#!/usr/bin/env python3
"""Учебный кейс планирования: генерирует CSV и ключ ответов.

Вход задан константами в этом файле. Выход:
  public/case/*.csv
  src/lib/case-answers.ts

Запуск из корня репозитория: python3 scripts/build_case.py
"""

from __future__ import annotations

import csv
import math
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CASE = ROOT / "public" / "case"
OUT_TS = ROOT / "src" / "lib" / "case-answers.ts"

# code, name, category, line, shelf_days, typical_week_kg
SKUS = [
    ("P01", "Филе грудки, 1 кг", "Птица", "Птица", 7, 900),
    ("P02", "Бедро, 1 кг", "Птица", "Птица", 7, 800),
    ("P03", "Тушка цыплёнка", "Птица", "Птица", 5, 1100),
    ("P04", "Фарш куриный, 0,5 кг", "Птица", "Птица", 5, 700),
    ("K01", "Сервелат", "Колбаса", "Колбаса", 30, 700),
    ("K02", "Докторская", "Колбаса", "Колбаса", 20, 800),
    ("K03", "Сосиски", "Колбаса", "Колбаса", 15, 900),
    ("K04", "Ветчина", "Колбаса", "Колбаса", 25, 600),
    ("M01", "Молоко 3,2%", "Молочка", "Молочка", 10, 1800),
    ("M02", "Кефир 1%", "Молочка", "Молочка", 12, 1400),
    ("M03", "Сметана 20%", "Молочка", "Молочка", 20, 900),
    ("M04", "Творог 5%", "Молочка", "Молочка", 14, 700),
]

FACTORS = [0.92, 1.00, 0.96, 1.08, 1.02, 1.00, 0.90, 1.05]
PROMO_WEEK = 6
PROMO_FACTOR = 1.22
PROMO_CATEGORY = "Колбаса"
REGIONS = ["Минск", "Брест", "Гомель"]
SHARES = [0.50, 0.30, 0.20]
WEEK_DATES = [
    "2026-10-05",
    "2026-10-12",
    "2026-10-19",
    "2026-10-26",
    "2026-11-02",
    "2026-11-09",
    "2026-11-16",
    "2026-11-23",
]
CAPACITY = {"Птица": 4000, "Колбаса": 2500, "Молочка": 6000}
SHORT_SERVICE = {"P03", "K03", "M02", "M04"}
BOM = {
    "P01": [("Тушка ЦБ", 1.25)],
    "P02": [("Тушка ЦБ", 1.18)],
    "P03": [("Тушка ЦБ", 1.02)],
    "P04": [("Тушка ЦБ", 1.10)],
    "K01": [("Мясо для колбасы", 0.95), ("Оболочка", 0.04)],
    "K02": [("Мясо для колбасы", 0.93), ("Оболочка", 0.03)],
    "K03": [("Мясо для колбасы", 0.90), ("Оболочка", 0.05)],
    "K04": [("Мясо для колбасы", 0.96), ("Оболочка", 0.02)],
    "M01": [("Молоко-сырьё", 1.02)],
    "M02": [("Молоко-сырьё", 1.01)],
    "M03": [("Молоко-сырьё", 3.20)],
    "M04": [("Молоко-сырьё", 4.50)],
}


def rhu(value: float) -> int:
    return int(math.floor(value + 0.5))


def safety_days(shelf: int) -> int:
    if shelf <= 10:
        return 3
    if shelf <= 20:
        return 5
    return 7


def split_regions(total: int) -> list[int]:
    raw = [total * share for share in SHARES]
    floors = [int(math.floor(v)) for v in raw]
    leftover = total - sum(floors)
    order = sorted(range(3), key=lambda i: (raw[i] - floors[i], -i), reverse=True)
    for i in range(leftover):
        floors[order[i]] += 1
    return floors


def constrain(values: list[int], capacity: int) -> list[int]:
    total = sum(values)
    if total <= capacity:
        return list(values)
    raw = [capacity * value / total for value in values]
    rounded = [rhu(v) for v in raw]
    diff = capacity - sum(rounded)
    index = max(range(len(values)), key=lambda i: (values[i], -i))
    rounded[index] += diff
    return rounded


def js_str(value: str) -> str:
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main() -> None:
    sales_rows: list[dict[str, str | int]] = []
    weekly: dict[str, list[int]] = {}

    for code, _name, category, _line, _shelf, base in SKUS:
        weeks: list[int] = []
        for index, factor in enumerate(FACTORS):
            used = PROMO_FACTOR if category == PROMO_CATEGORY and index + 1 == PROMO_WEEK else factor
            total = rhu(base * used)
            weeks.append(total)
            parts = split_regions(total)
            promo = 1 if category == PROMO_CATEGORY and index + 1 == PROMO_WEEK else 0
            for region, kg in zip(REGIONS, parts):
                sales_rows.append(
                    {
                        "week": index + 1,
                        "week_start": WEEK_DATES[index],
                        "region": region,
                        "sku": code,
                        "kg": kg,
                        "promo": promo,
                    }
                )
        weekly[code] = weeks

    answers = []
    by_line: dict[str, list[dict]] = {line: [] for line in CAPACITY}
    for code, name, category, line, shelf, _base in SKUS:
        weeks = weekly[code]
        chosen: list[int] = []
        for week_number in range(8, 0, -1):
            promo = category == PROMO_CATEGORY and week_number == PROMO_WEEK
            if promo:
                continue
            chosen.append(week_number)
            if len(chosen) == 4:
                break
        chosen_sorted = sorted(chosen)
        forecast = rhu(sum(weeks[w - 1] for w in chosen_sorted) / 4)
        days = safety_days(shelf)
        safety = rhu(forecast / 7 * days)
        if shelf <= 10:
            opening = rhu(forecast * 0.45)
        else:
            opening = rhu(forecast * 0.80)
        unconstrained = max(0, forecast + safety - opening)
        week8 = weeks[7]
        if code in SHORT_SERVICE:
            ordered = rhu(week8 / 0.92)
        else:
            ordered = week8
        row = {
            "code": code,
            "name": name,
            "category": category,
            "line": line,
            "shelfDays": shelf,
            "safetyDays": days,
            "weeksUsed": chosen_sorted,
            "weekKg": weeks,
            "forecast": forecast,
            "safety": safety,
            "opening": opening,
            "unconstrained": unconstrained,
            "shippedWeek8": week8,
            "orderedWeek8": ordered,
        }
        answers.append(row)
        by_line[line].append(row)

    for line, rows in by_line.items():
        constrained = constrain([row["unconstrained"] for row in rows], CAPACITY[line])
        for row, plan in zip(rows, constrained):
            row["constrained"] = plan

    materials: dict[str, int] = {}
    bom_rows = []
    for row in answers:
        for material, coeff in BOM[row["code"]]:
            need = rhu(row["constrained"] * coeff)
            materials[material] = materials.get(material, 0) + need
            bom_rows.append((row["code"], material, f"{coeff:.2f}"))

    service_shipped = sum(row["shippedWeek8"] for row in answers)
    service_ordered = sum(row["orderedWeek8"] for row in answers)

    CASE.mkdir(parents=True, exist_ok=True)

    # Точка с запятой и запятая в дробях: так русский Excel открывает файл колонками.
    def open_csv(name: str):
        return (CASE / name).open("w", newline="", encoding="utf-8-sig")

    with open_csv("sku.csv") as handle:
        writer = csv.writer(handle, delimiter=";")
        writer.writerow(["sku", "name", "category", "line", "shelf_days"])
        for code, name, category, line, shelf, _base in SKUS:
            writer.writerow([code, name, category, line, shelf])

    with open_csv("sales.csv") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=["week", "week_start", "region", "sku", "kg", "promo"],
            delimiter=";",
        )
        writer.writeheader()
        writer.writerows(sales_rows)

    with open_csv("bom.csv") as handle:
        writer = csv.writer(handle, delimiter=";")
        writer.writerow(["sku", "material", "kg_raw_per_kg_finished"])
        for sku, material, coeff in bom_rows:
            writer.writerow([sku, material, coeff.replace(".", ",")])

    with open_csv("opening-stock.csv") as handle:
        writer = csv.writer(handle, delimiter=";")
        writer.writerow(["sku", "opening_kg"])
        for row in answers:
            writer.writerow([row["code"], row["opening"]])

    with open_csv("capacity.csv") as handle:
        writer = csv.writer(handle, delimiter=";")
        writer.writerow(["line", "kg_per_week"])
        for line, kg in CAPACITY.items():
            writer.writerow([line, kg])

    with open_csv("service-week8.csv") as handle:
        writer = csv.writer(handle, delimiter=";")
        writer.writerow(["sku", "ordered_kg", "shipped_kg"])
        for row in answers:
            writer.writerow([row["code"], row["orderedWeek8"], row["shippedWeek8"]])

    lines_out = []
    for line, rows in by_line.items():
        lines_out.append(
            {
                "line": line,
                "capacity": CAPACITY[line],
                "unconstrained": sum(row["unconstrained"] for row in rows),
                "constrained": sum(row["constrained"] for row in rows),
            }
        )

    def sku_literal(row: dict) -> str:
        weeks = ", ".join(str(v) for v in row["weeksUsed"])
        week_kg = ", ".join(str(v) for v in row["weekKg"])
        return (
            "  {\n"
            f"    code: {js_str(row['code'])},\n"
            f"    name: {js_str(row['name'])},\n"
            f"    category: {js_str(row['category'])},\n"
            f"    line: {js_str(row['line'])},\n"
            f"    shelfDays: {row['shelfDays']},\n"
            f"    safetyDays: {row['safetyDays']},\n"
            f"    weeksUsed: [{weeks}],\n"
            f"    weekKg: [{week_kg}],\n"
            f"    forecast: {row['forecast']},\n"
            f"    safety: {row['safety']},\n"
            f"    opening: {row['opening']},\n"
            f"    unconstrained: {row['unconstrained']},\n"
            f"    constrained: {row['constrained']},\n"
            f"    shippedWeek8: {row['shippedWeek8']},\n"
            f"    orderedWeek8: {row['orderedWeek8']},\n"
            "  }"
        )

    material_lines = ",\n".join(
        f"  {{ material: {js_str(name)}, kg: {kg} }}"
        for name, kg in materials.items()
    )
    line_lines = ",\n".join(
        "  {\n"
        f"    line: {js_str(row['line'])},\n"
        f"    capacity: {row['capacity']},\n"
        f"    unconstrained: {row['unconstrained']},\n"
        f"    constrained: {row['constrained']},\n"
        "  }"
        for row in lines_out
    )
    sales_total = sum(int(row["kg"]) for row in sales_rows)
    body = f"""// Сгенерировано scripts/build_case.py. Не правьте руками.
export type SkuAnswer = {{
  code: string;
  name: string;
  category: string;
  line: string;
  shelfDays: number;
  safetyDays: number;
  weeksUsed: number[];
  weekKg: number[];
  forecast: number;
  safety: number;
  opening: number;
  unconstrained: number;
  constrained: number;
  shippedWeek8: number;
  orderedWeek8: number;
}};

export const caseAnswers = {{
  promoWeek: {PROMO_WEEK},
  promoCategory: {js_str(PROMO_CATEGORY)},
  planWeekStart: "2026-11-30",
  salesKg: {sales_total},
  salesRows: {len(sales_rows)},
  forecastKg: {sum(row['forecast'] for row in answers)},
  serviceOrderedKg: {service_ordered},
  serviceShippedKg: {service_shipped},
  serviceLevel: {service_shipped / service_ordered:.6f},
  skus: [
{",\n".join(sku_literal(row) for row in answers)}
  ] as SkuAnswer[],
  lines: [
{line_lines}
  ],
  materials: [
{material_lines}
  ],
}};
"""
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    OUT_TS.write_text(body, encoding="utf-8")
    print(f"sales {sales_total} kg, {len(sales_rows)} rows")
    print(f"service {service_shipped}/{service_ordered} = {service_shipped / service_ordered:.4f}")
    for row in lines_out:
        print(row["line"], row["unconstrained"], "->", row["constrained"], "/", row["capacity"])
    for name, kg in materials.items():
        print(name, kg)


if __name__ == "__main__":
    main()
