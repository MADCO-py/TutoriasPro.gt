import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";
import { Link } from "react-router-dom";
import { Minus, Plus, Star, Users, Clock3, CalendarDays, Info, GraduationCap } from "lucide-react";
import type { Day, Duration, Subject } from "@/types";
import { DURATIONS, DAYS, SUBJECTS, formatHour, topicById, daysLabel } from "@/data/subjects";
import type { BookingRequest } from "@/lib/booking";
import { BookingButton, HeardFrom } from "./BookingButton";
import { type Assignment, planSessions, RECOMMENDED_DURATION, recommendedHour, sessionPrice, q, EXTRA_STUDENT_DISCOUNT, UNI_DISCOUNT, UNI_EVENT } from "@/lib/pricing";
import { Initials } from "./Initials";
import { TopicPicker } from "./TopicPicker";
import { DayPicker } from "./DayPicker";
import { cn } from "@/lib/utils";

export function Calculator() {
  const [topics, setTopics] = useState<string[]>([]);
  const [openSubjects, setOpenSubjects] = useState<Subject[]>([]);
  const toggleOpen = (s: Subject) => setOpenSubjects((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));
  const [students, setStudents] = useState(1);
  const [manual, setManual] = useState<Duration | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, 0.05);
  const resultVisible = useInView(resultRef, 0.3);

  const [days, setDays] = useState<Day[]>([]);
  const [uni, setUni] = useState(false);
  // La sección "Descuento universitario" lo activa al tocar "Calcular con descuento"
  useEffect(() => {
    const on = () => setUni(true);
    window.addEventListener(UNI_EVENT, on);
    return () => window.removeEventListener(UNI_EVENT, on);
  }, []);
  const uniFactor = uni ? 1 - UNI_DISCOUNT : 1;
  const plan = useMemo(() => planSessions(topics, days), [topics, days]);
  const toggle = (id: string) => setTopics((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  // Una clase por materia. La siguiente materia se propone justo después de la anterior
  // (por ejemplo Mate de 3 a 4 y Física de 4 a 5). Si el tutor no puede a esa hora, otro día.
  const duration = manual ?? RECOMMENDED_DURATION;
  const sessions: (Assignment & { duration: Duration; base: number; total: number; hour: number; day: Day; subjectLabel: string; offDays: boolean; saved: number })[] = [];
  for (const a of plan) {
    const base = a.tutor.prices[duration];
    const total = sessionPrice(base, students) * uniFactor;
    const prev = sessions[sessions.length - 1];
    // Días que le sirven al papá y que el tutor tiene (si no coincide ninguno, los del tutor)
    const okDays = days.length && a.tutor.days.some((d) => days.includes(d)) ? a.tutor.days.filter((d) => days.includes(d)) : a.tutor.days;
    let day: Day = okDays[0];
    let hour = recommendedHour(a.tutor);
    if (prev) {
      const next = prev.hour + Math.ceil(prev.duration / 60);
      if (okDays.includes(prev.day) && a.tutor.hours.includes(next)) {
        day = prev.day; hour = next;
      } else {
        day = okDays.find((d) => d !== prev.day) ?? okDays[0];
      }
    }
    const subjectLabel = SUBJECTS.find((x) => x.value === a.subject)!.label;
    const offDays = days.length > 0 && !days.includes(day); // el tutor no tiene los días que pidió
    sessions.push({ ...a, duration, base, total, hour, day, subjectLabel, offDays, saved: base * students - sessionPrice(base, students) });
  }
  const grand = sessions.reduce((s, x) => s + x.total, 0);
  const saved = sessions.reduce((s, x) => s + x.saved, 0);
  const uniSaved = sessions.reduce((s, x) => s + sessionPrice(x.base, students), 0) - grand;
  const recForAll = RECOMMENDED_DURATION;

  const request: BookingRequest = {
    source: "Calculadora",
    classes: sessions.map((s) => ({
      subject: s.subjectLabel,
      tutor: s.tutor.name,
      topics: s.topics.map((id) => topicById(id)?.label ?? id),
      when: `${DAYS.find((d) => d.value === s.day)?.label} ${formatHour(s.hour)}${s.offDays ? " (no coincide con los días que pidió)" : ""}`,
      duration: DURATIONS.find((d) => d.value === s.duration)?.label ?? "",
      price: s.total,
    })),
    students,
    days,
    total: grand,
    uni,
  };

  return (
    <section id="precios" ref={sectionRef} className="bg-cloud py-14 sm:py-20">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">Calculadora de precios</p>
          <h2 className="section-title mt-2">Arme su tutoría y vea cuánto sale</h2>
          <p className="mt-2 text-muted">
            Escoja los cursos y cuántos patojos se van a conectar. Le recomendamos tutor, duración y hora.
            Cada estudiante extra paga solo el {EXTRA_STUDENT_DISCOUNT * 100} %.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[3fr_2fr]">
          {/* Opciones */}
          <div className="min-w-0 space-y-6 rounded-xl bg-surface p-6 sm:p-8">
            <div>
              <p className="font-semibold">1. ¿Qué cursos quiere llevar?</p>
              <p className="mb-3 text-sm text-muted">Toque una o varias materias y escoja los cursos.</p>
              <TopicPicker open={openSubjects} onOpen={toggleOpen} selected={topics} onToggle={toggle} />
              <p className="mt-4 flex gap-2 rounded bg-brand-soft p-3 text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                <span>
                  <b>Escoja todos los temas que quiera de una materia: el precio no sube.</b> Todos van en la misma clase.
                  Si necesita otra materia (por ejemplo Mate y Física), esa es otra clase aparte.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <div>
                <p className="font-semibold">2. ¿Cuántos estudiantes?</p>
                <p className="text-sm text-muted">Hermanos, primos o cuates en la misma clase</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setStudents(Math.max(1, students - 1))} className="rounded-full border border-line p-2 hover:border-ink" aria-label="Menos estudiantes"><Minus className="h-4 w-4" /></button>
                <span className="w-8 text-center text-2xl font-semibold">{students}</span>
                <button onClick={() => setStudents(Math.min(6, students + 1))} className="rounded-full border border-line p-2 hover:border-ink" aria-label="Más estudiantes"><Plus className="h-4 w-4" /></button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-line p-4 hover:border-ink has-[:checked]:border-brand has-[:checked]:bg-brand-soft">
              <span className="flex gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span>
                  <span className="block font-semibold">Soy universitario (−{UNI_DISCOUNT * 100} %)</span>
                  <span className="text-sm text-muted">De cualquier universidad. Se confirma con su carné.</span>
                </span>
              </span>
              <input type="checkbox" checked={uni} onChange={(e) => setUni(e.target.checked)} className="peer sr-only" />
              <span aria-hidden className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", uni ? "bg-brand" : "bg-line")}>
                <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", uni ? "left-[22px]" : "left-0.5")} />
              </span>
            </label>

            <div className="border-t border-line pt-6">
              <p className="font-semibold">3. ¿Qué días le quedan?</p>
              <p className="mb-3 text-sm text-muted">Cualquier día, solo entre semana, solo sábado… usted escoge.</p>
              <DayPicker value={days} onChange={setDays} size="sm" />
            </div>

            <div className="border-t border-line pt-6">
              <p className="font-semibold">4. Duración</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {DURATIONS.map((d) => {
                  const on = (manual ?? recForAll) === d.value;
                  const isRec = d.value === recForAll;
                  return (
                    <button
                      key={d.value}
                      onClick={() => setManual(d.value === recForAll ? null : d.value)}
                      className={cn("relative rounded-lg border p-3 text-left transition-colors", on ? "border-brand bg-brand-soft" : "border-line hover:border-ink")}
                    >
                      {isRec && <span className="absolute -top-2.5 right-2 rounded-sm bg-brand px-2 py-0.5 text-[10px] font-bold uppercase text-white">Recomendado</span>}
                      <span className="block font-semibold">{d.label}</span>
                      <span className="text-xs text-muted">{d.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Resultado */}
          <div id="resumen" ref={resultRef} className="flex scroll-mt-20 flex-col rounded-xl bg-panel p-6 text-white sm:p-8 lg:sticky lg:top-20 lg:self-start">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand"><Star className="h-4 w-4 fill-brand" /> Lo más recomendado</p>

            {sessions.length === 0 ? (
              <p className="mt-6 text-white/70">Toque Matemática, Física o Química y escoja al menos un curso para ver la recomendación.</p>
            ) : (
              <>
                <div className="mt-5 space-y-4">
                  {sessions.map((s, k) => (
                    <div key={s.subject + s.tutor.id} className="rounded-lg bg-white/5 p-4">
                      <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-brand">Clase {k + 1} · {s.subjectLabel}</p>
                      <div className="flex items-center gap-3">
                        <Initials name={s.tutor.name} className="h-10 w-10 text-sm" />
                        <div className="flex-1">
                          <Link to={`/tutor/${s.tutor.slug}`} className="font-semibold hover:underline">{s.tutor.name}</Link>
                          <p className="text-xs text-white/60">{s.topics.map((id) => topicById(id)?.label).join(" · ")}</p>
                        </div>
                        <p className="text-lg font-semibold">{q(s.total)}</p>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-white/70">
                        <span className="flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {DURATIONS.find((d) => d.value === s.duration)?.label}</span>
                        <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Mejor el {DAYS.find((d) => d.value === s.day)?.label.toLowerCase()} a las {formatHour(s.hour)}</span>
                        {s.offDays && (
                          <span className="basis-full text-brand">{s.tutor.name.split(" ")[0]} no tiene libre {daysLabel(days).toLowerCase()}; este es su día más cercano.</span>
                        )}
                        <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {students === 1 ? `1 estudiante · ${q(s.base)}` : `${q(s.base)} + ${students - 1} × ${q(s.base * (1 - EXTRA_STUDENT_DISCOUNT))} (50 %)`}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  {saved > 0 && (
                    <p className="flex justify-between text-sm text-brand"><span>Ahorro combo hermanos</span><span>−{q(saved)}</span></p>
                  )}
                  {uni && uniSaved > 0 && (
                    <p className="flex justify-between text-sm text-brand"><span>Descuento universitario ({UNI_DISCOUNT * 100} %)</span><span>−{q(uniSaved)}</span></p>
                  )}
                  <p className="mt-1 flex items-end justify-between">
                    <span className="text-white/70">Total {sessions.length > 1 ? `(${sessions.length} clases)` : "por clase"}</span>
                    <span className="text-4xl font-semibold">{q(grand)}</span>
                  </p>
                  <p className="mt-2 text-xs text-white/50">Precios recomendados por los tutores. Se confirman por WhatsApp.</p>
                </div>

                <HeardFrom dark className="mt-6" />
                <BookingButton request={request} className="btn-primary mt-4 w-full">
                  Agendar esto por WhatsApp
                </BookingButton>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Celular: total siempre a la vista mientras escoge (se esconde cuando ya se ve el resumen) */}
      {inView && !resultVisible && sessions.length > 0 && (
        <div className="fixed inset-x-0 bottom-[61px] z-30 border-t border-line bg-surface px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-muted">{sessions.length > 1 ? `${sessions.length} clases` : "1 clase"} · {students} {students === 1 ? "estudiante" : "estudiantes"}</p>
              <p className="text-xl font-semibold">{q(grand)}</p>
            </div>
            <button
              onClick={() => resultRef.current?.scrollIntoView({ behavior: "smooth" })}
              className="btn-primary min-w-0 px-5"
            >
              Ver recomendación
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
