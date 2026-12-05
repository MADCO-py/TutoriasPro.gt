import type { Day } from "@/types";
import { DAYS, WEEKDAYS, WEEKEND } from "@/data/subjects";
import { cn } from "@/lib/utils";

// Selector de días: atajos (cualquier día / entre semana / fin de semana) + días sueltos.
// Lista vacía = cualquier día.
export function DayPicker({ value, onChange, size = "md" }: { value: Day[]; onChange: (d: Day[]) => void; size?: "sm" | "md" }) {
  const same = (a: Day[]) => a.length === value.length && a.every((d) => value.includes(d));
  const toggle = (d: Day) => onChange(value.includes(d) ? value.filter((x) => x !== d) : [...value, d]);
  const chip = cn("chip", size === "sm" && "px-3 py-1.5");

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => onChange([])} className={cn(chip, value.length === 0 && "chip-on")}>Cualquier día</button>
        <button type="button" onClick={() => onChange(same(WEEKDAYS) ? [] : WEEKDAYS)} className={cn(chip, same(WEEKDAYS) && "chip-on")}>Entre semana</button>
        <button type="button" onClick={() => onChange(same(WEEKEND) ? [] : WEEKEND)} className={cn(chip, same(WEEKEND) && "chip-on")}>Fin de semana</button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {DAYS.map((d) => (
          <button
            key={d.value} type="button" onClick={() => toggle(d.value)} aria-pressed={value.includes(d.value)}
            className={cn("h-9 min-w-[44px] rounded border px-2 text-sm font-medium transition-colors",
              value.includes(d.value) ? "border-brand bg-brand text-white" : "border-line bg-surface hover:border-ink")}
            title={d.label}
          >
            {d.short}
          </button>
        ))}
      </div>
    </div>
  );
}
