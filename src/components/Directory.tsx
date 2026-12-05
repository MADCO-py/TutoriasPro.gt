import { useMemo, useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import type { Day, Level, Subject, Tutor, University } from "@/types";
import { SUBJECTS, LEVELS, UNIVERSITIES, formatHour } from "@/data/subjects";
import { DayPicker } from "./DayPicker";
import { TUTORS } from "@/data/tutors";
import { q } from "@/lib/pricing";
import { TutorCard } from "./TutorCard";
import { cn } from "@/lib/utils";

const ALL_HOURS = [...new Set(TUTORS.flatMap((t) => t.hours))].sort((a, b) => a - b);
const MAX_HOUR_PRICE = Math.max(...TUTORS.map((t) => t.prices[60]));
const MIN_HOUR_PRICE = Math.min(...TUTORS.map((t) => t.prices[60]));

export function Directory() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [level, setLevel] = useState<Level | "">("");
  const [uni, setUni] = useState<University | "">("");
  const [days, setDays] = useState<Day[]>([]);
  const [hour, setHour] = useState<number | "">("");
  const [maxPrice, setMaxPrice] = useState(MAX_HOUR_PRICE);
  const [showMore, setShowMore] = useState(false);

  const coverage = (t: Tutor) => subjects.filter((s) => t.subjects.includes(s)).length;
  const list = useMemo(
    () =>
      TUTORS.filter((t) =>
        (subjects.length === 0 || subjects.some((s) => t.subjects.includes(s))) &&
        (!level || t.levels.includes(level)) &&
        (!uni || t.university === uni) &&
        (days.length === 0 || days.some((d) => t.days.includes(d))) &&
        (hour === "" || t.hours.includes(hour)) &&
        t.prices[60] <= maxPrice
      ).sort((a, b) =>
        // primero los que dan TODAS las materias escogidas, luego el más barato
        coverage(b) - coverage(a) || a.prices[60] - b.prices[60]
      ),
    [subjects, level, uni, days, hour, maxPrice]
  );

  const extraCount = [level, uni, hour !== "" ? "h" : "", days.length ? "d" : "", maxPrice < MAX_HOUR_PRICE ? "p" : ""].filter(Boolean).length;
  const active = subjects.length > 0 || !!level || !!uni || days.length > 0 || hour !== "" || maxPrice < MAX_HOUR_PRICE;
  const clear = () => { setSubjects([]); setLevel(""); setUni(""); setDays([]); setHour(""); setMaxPrice(MAX_HOUR_PRICE); };
  const toggleSubject = (s: Subject) => setSubjects((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));

  const select = "h-11 w-full rounded border border-line bg-surface px-3 text-base focus:border-brand focus:outline-none sm:h-10 sm:text-sm";

  return (
    <section id="tutores" className="container-x py-14 sm:py-20">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">Nuestros tutores</p>
          <h2 className="section-title mt-2">Escoja al que más le convenga</h2>
          <p className="mt-2 text-muted">Filtre por materia, día, hora y presupuesto.</p>
        </div>
        {active && (
          <button onClick={clear} className="flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
            <X className="h-4 w-4" /> Quitar filtros
          </button>
        )}
      </div>

      {/* Filtros */}
      <div className="mt-8 rounded-xl border border-line p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="mr-1 h-4 w-4 text-muted" />
          <button onClick={() => setSubjects([])} className={cn("chip", subjects.length === 0 && "chip-on")}>Todas</button>
          {SUBJECTS.map(({ value, label, icon: Icon }) => (
            <button key={value} onClick={() => toggleSubject(value)} aria-pressed={subjects.includes(value)} className={cn("chip", subjects.includes(value) && "chip-on")}>
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
          <span className="ml-1 hidden text-xs text-muted sm:inline">Puede escoger varias</span>
        </div>

        {/* En celular los demás filtros van plegados */}
        <button
          onClick={() => setShowMore(!showMore)}
          aria-expanded={showMore}
          className="mt-4 flex w-full items-center justify-between rounded border border-line px-3 py-2.5 text-sm font-medium lg:hidden"
        >
          <span>Más filtros{extraCount > 0 ? ` (${extraCount})` : ""}: nivel, día, hora, precio</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", showMore && "rotate-180")} />
        </button>

        <div className={cn(showMore ? "block" : "hidden", "lg:block")}>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm">
            <span className="mb-1 block font-medium">Nivel</span>
            <select value={level} onChange={(e) => setLevel(e.target.value as Level | "")} className={select}>
              <option value="">Cualquiera</option>
              {LEVELS.map((l) => <option key={l.value} value={l.value}>{l.label}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Universidad</span>
            <select value={uni} onChange={(e) => setUni(e.target.value as University | "")} className={select}>
              <option value="">Cualquiera</option>
              {UNIVERSITIES.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 block font-medium">Hora</span>
            <select value={hour} onChange={(e) => setHour(e.target.value === "" ? "" : Number(e.target.value))} className={select}>
              <option value="">Cualquiera</option>
              {ALL_HOURS.map((h) => <option key={h} value={h}>{formatHour(h)}</option>)}
            </select>
          </label>
          <label className="text-sm">
            <span className="mb-1 flex justify-between font-medium">
              <span>Precio máx. por hora</span>
              <span className="text-brand">{q(maxPrice)}</span>
            </span>
            <input
              type="range" min={MIN_HOUR_PRICE} max={MAX_HOUR_PRICE} step={5} value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 w-full accent-brand"
            />
          </label>
        </div>

        <div className="mt-5">
          <span className="mb-2 block text-sm font-medium">¿Qué días le quedan?</span>
          <DayPicker value={days} onChange={setDays} size="sm" />
        </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted">{list.length} {list.length === 1 ? "tutor disponible" : "tutores disponibles"}</p>
      {/* Celular: tarjetas que se deslizan de lado (como Tesla). Pantalla grande: cuadrícula */}
      <div className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 xl:grid-cols-4">
        {list.map((t) => (
          <div key={t.id} className="flex w-[84%] shrink-0 snap-start sm:w-auto">
            <TutorCard tutor={t} covers={subjects.length > 1 && coverage(t) === subjects.length ? subjects : undefined} />
          </div>
        ))}
      </div>
      {list.length > 1 && <p className="mt-2 text-center text-xs text-muted sm:hidden">← Deslice para ver más →</p>}
      {list.length === 0 && (
        <div className="mt-4 rounded-xl bg-cloud p-10 text-center text-muted">
          Ningún tutor cumple con todo eso. Pruebe quitando algún filtro.
        </div>
      )}
    </section>
  );
}
