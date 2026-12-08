"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { supportWeeks, type SupportWeek } from "@/lib/support";

const STORAGE_KEY = "support-weeks-v1";

export function SupportBoard() {
  const [done, setDone] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) setDone(parsed.filter((item) => typeof item === "string"));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setReady(true);
  }, []);

  function toggle(week: SupportWeek, checked: boolean) {
    const next = checked ? [...new Set([...done, week.id])] : done.filter((id) => id !== week.id);
    setDone(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {ready ? `Отмечено ${done.length} из ${supportWeeks.length}.` : "Сверяю отметки."}
        </p>
        <Button
          variant="outline"
          size="sm"
          disabled={done.length === 0}
          onClick={() => {
            setDone([]);
            window.localStorage.removeItem(STORAGE_KEY);
          }}
        >
          Сбросить
        </Button>
      </div>
      <ol className="space-y-3">
        {supportWeeks.map((week) => (
          <li key={week.id} className="rounded-2xl bg-card px-4 py-4 ring-1 ring-foreground/10">
            <label className="flex gap-3">
              <Checkbox
                className="mt-1"
                checked={done.includes(week.id)}
                onCheckedChange={(value) => toggle(week, value)}
                aria-label={week.title}
              />
              <span>
                <span className="font-medium">{week.title}</span>
                <span className="ml-2 text-sm text-muted-foreground">{week.hours}</span>
              </span>
            </label>
            <ul className="mt-3 list-disc space-y-2 pl-10 text-sm leading-6">
              {week.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            <p className="mt-3 pl-7 text-sm">
              <span className="font-medium">Готово, когда: </span>
              {week.doneWhen}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
