import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import type { Subject } from "@/types";
import { SUBJECTS, TOPICS, LEVELS } from "@/data/subjects";
import { cn } from "@/lib/utils";

interface Props {
  /** Materias desplegadas (pueden ser varias a la vez) */
  open: Subject[];
  onOpen: (s: Subject) => void;
  selected: string[];
  onToggle: (id: string) => void;
}

// Tres botones (Matemática, Física, Química). Al tocar uno se despliegan sus cursos
// en orden, de lo más básico a lo más avanzado. Se pueden abrir varias materias a la vez.
export function TopicPicker({ open, onOpen, selected, onToggle }: Props) {

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {SUBJECTS.map(({ value, label, icon: Icon }) => {
          const count = TOPICS.filter((t) => t.subject === value && selected.includes(t.id)).length;
          const on = open.includes(value);
          return (
            <button
              key={value}
              onClick={() => onOpen(value)}
              aria-expanded={on}
              className={cn(
                "relative flex flex-col items-center gap-2 rounded-lg border px-2 py-4 transition-colors sm:flex-row sm:justify-center",
                on ? "border-brand bg-brand text-white" : "border-line bg-surface hover:border-ink"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-semibold sm:text-base">{label}</span>
              <ChevronDown className={cn("hidden h-4 w-4 transition-transform sm:block", on && "rotate-180")} />
              {count > 0 && (
                <span className={cn("absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-sm px-1 text-[11px] font-bold", on ? "bg-ink text-surface" : "bg-brand text-white")}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence initial={false}>
        {SUBJECTS.filter((sub) => open.includes(sub.value)).map((sub) => {
          const list = TOPICS.filter((t) => t.subject === sub.value);
          return (
          <motion.div
            key={sub.value}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            {/* Indicador de dificultad */}
            <div className="mt-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
              <span className="flex items-center gap-1.5 text-ink"><sub.icon className="h-3.5 w-3.5 text-brand" /> {sub.label}</span>
              <span>Básico</span>
              <span className="h-1 flex-1 rounded-full bg-gradient-to-r from-brand/20 to-brand" />
              <span className="text-brand">Avanzado</span>
            </div>
            <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {list.map((t, k) => {
                const on = selected.includes(t.id);
                return (
                  <li key={t.id}>
                    <button
                      onClick={() => onToggle(t.id)}
                      aria-pressed={on}
                      className={cn(
                        "group flex h-full w-full gap-3 rounded-lg border p-3.5 text-left transition-all",
                        on ? "border-brand bg-brand-soft" : "border-line bg-surface hover:border-ink"
                      )}
                    >
                      <span className={cn(
                        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                        on ? "bg-brand text-white" : "bg-cloud text-muted"
                      )}>
                        {on ? <Check className="h-4 w-4" /> : k + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span>
                            <span className="block font-semibold leading-tight">{t.label}</span>
                            <span className="mt-0.5 block text-[13px] font-medium text-brand-dark">{t.area}</span>
                          </span>
                          <span className="flex shrink-0 gap-1 pt-0.5 text-brand">
                            {t.icons.map((Icon, i) => <Icon key={i} className="h-3.5 w-3.5" strokeWidth={2.25} />)}
                          </span>
                        </span>
                        <span className="mt-1.5 block text-xs leading-relaxed text-muted">{t.subtopics.join(" · ")}</span>
                        <span className="mt-2 inline-block rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                          {LEVELS.find((l) => l.value === t.level)?.label}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
