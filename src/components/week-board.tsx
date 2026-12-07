"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { months, weekCount, type Week } from "@/lib/plan";

const STORAGE_KEY = "polgoda-do-plana-weeks";

export function WeekBoard() {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setDone(parsed.filter((item) => typeof item === "string"));
        }
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setReady(true);
  }, []);

  function toggle(week: Week, checked: boolean) {
    const next = checked ? [...new Set([...done, week.id])] : done.filter((id) => id !== week.id);
    setDone(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function reset() {
    setDone([]);
    window.localStorage.removeItem(STORAGE_KEY);
  }

  const closed = done.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {ready
            ? `Отмечено ${closed} из ${weekCount}. Галочки остаются в этом браузере.`
            : "Сверяю отметки в браузере."}
        </p>
        <Button variant="outline" size="sm" onClick={reset} disabled={closed === 0}>
          Сбросить отметки
        </Button>
      </div>
      {months.map((month, index) => (
        <section key={month.id} className="rounded-2xl bg-card ring-1 ring-foreground/10">
          <details open={index === 0} className="group">
            <summary className="cursor-pointer list-none px-4 py-4 sm:px-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-heading text-xl">{month.title}</h2>
                <span className="text-sm text-muted-foreground">
                  {month.weeks.filter((week) => done.includes(week.id)).length}/{month.weeks.length}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{month.aim}</p>
            </summary>
            <ol className="divide-y divide-border border-t border-border">
              {month.weeks.map((week) => {
                const checked = done.includes(week.id);
                return (
                  <li key={week.id} className="px-4 py-4 sm:px-5">
                    <label className="flex gap-3">
                      <Checkbox
                        className="mt-1"
                        checked={checked}
                        onCheckedChange={(value) => toggle(week, value)}
                        aria-label={week.title}
                      />
                      <span>
                        <span className="font-medium">{week.title}</span>
                        <span className="ml-2 text-sm text-muted-foreground">{week.hours}</span>
                      </span>
                    </label>
                    <ul className="mt-3 space-y-2 pl-7 text-sm leading-6">
                      {week.tasks.map((task) => (
                        <li key={task} className="list-disc">
                          {task}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 pl-7 text-sm">
                      <span className="font-medium">Готово, когда: </span>
                      {week.doneWhen}
                    </p>
                  </li>
                );
              })}
            </ol>
          </details>
        </section>
      ))}
    </div>
  );
}
