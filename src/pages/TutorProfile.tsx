import { useEffect, useRef, useState } from "react";
import { useInView } from "@/lib/useInView";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Sparkles, Minus, Plus, Check } from "lucide-react";
import type { Day, Duration } from "@/types";
import { tutorBySlug } from "@/data/tutors";
import { SUBJECTS, TOPICS, DAYS, DURATIONS, UNIVERSITIES, LEVELS, formatHour, topicById } from "@/data/subjects";
import { PLATFORMS } from "@/data/site";
import type { BookingRequest } from "@/lib/booking";
import { BookingButton, HeardFrom } from "@/components/BookingButton";
import { RECOMMENDED_DURATION, recommendedHour, sessionPrice, q, EXTRA_STUDENT_DISCOUNT } from "@/lib/pricing";
import { Initials } from "@/components/Initials";
import { cn } from "@/lib/utils";

export function TutorProfile() {
  const { slug = "" } = useParams();
  const [params] = useSearchParams();
  const tutor = tutorBySlug(slug);

  const initialTopic = params.get("tema");
  const [topics, setTopics] = useState<string[]>(initialTopic && tutor?.topics.includes(initialTopic) ? [initialTopic] : []);
  const toggleTopic = (id: string) => setTopics((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));
  const [slot, setSlot] = useState<{ day: Day; hour: number } | null>(
    tutor ? { day: tutor.days.find((d) => (params.get("dias") ?? "").split(",").includes(d)) ?? tutor.days[0], hour: recommendedHour(tutor) } : null
  );
  const [students, setStudents] = useState(1);
  const [duration, setDuration] = useState<Duration>(60);
  const bookRef = useRef<HTMLElement>(null);
  const bookVisible = useInView(bookRef, 0.15);
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>("Zoom");

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  if (!tutor) {
    return (
      <main className="container-x py-32 text-center">
        <h1 className="text-3xl font-semibold">No encontramos a ese tutor</h1>
        <Link to="/" className="btn-primary mt-6">Volver al inicio</Link>
      </main>
    );
  }

  const uni = UNIVERSITIES.find((u) => u.value === tutor.university)!;
  const base = tutor.prices[duration];
  // Una clase por materia: varios temas de la misma materia = mismo precio
  const classSubjects = SUBJECTS.filter((s) => topics.some((id) => topicById(id)?.subject === s.value));
  const classes = Math.max(1, classSubjects.length);
  const perClass = sessionPrice(base, students);
  const total = perClass * classes;
  const allHours = [14, 15, 16, 17, 18];
  const rec = RECOMMENDED_DURATION;

  const when = slot ? `${DAYS.find((d) => d.value === slot.day)?.label} ${formatHour(slot.hour)}` : undefined;
  const durationLabel = DURATIONS.find((d) => d.value === duration)?.label ?? "";
  const request: BookingRequest = {
    source: "Perfil del tutor",
    classes: (classSubjects.length ? classSubjects : [null]).map((s, k) => ({
      subject: s?.label,
      tutor: tutor.name,
      topics: s ? topics.filter((id) => topicById(id)?.subject === s.value).map((id) => topicById(id)?.label ?? id) : [],
      // la segunda materia va justo después de la primera
      when: slot ? `${DAYS.find((d) => d.value === slot.day)?.label} ${formatHour(slot.hour + k * Math.ceil(duration / 60))}` : when,
      duration: durationLabel,
      price: perClass,
    })),
    students,
    total,
    platform,
  };

  return (
    <main className="pb-20 lg:pb-0">
      {/* Encabezado */}
      <section className="bg-cloud">
        <div className="container-x py-10">
          <Link to="/" state={{ scrollTo: "tutores" }} className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" /> Todos los tutores
          </Link>
          <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
            <Initials name={tutor.name} className="h-28 w-28 text-4xl" />
            <div>
              <div className="flex flex-wrap gap-2">
                {tutor.subjects.map((s) => (
                  <span key={s} className="rounded bg-brand px-2.5 py-1 text-xs font-semibold text-white">{SUBJECTS.find((x) => x.value === s)?.label}</span>
                ))}
              </div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{tutor.name}</h1>
              <p className="mt-1 text-muted">{tutor.age} años · De {tutor.from}</p>
              <p className="text-muted">{tutor.career} · {tutor.year} · {uni.label}</p>
              <p className="mt-3 max-w-2xl text-lg">{tutor.tagline}</p>
            </div>
          </div>

          {/* Datos grandes estilo Tesla */}
          <div className="mt-10 grid grid-cols-2 gap-x-10 gap-y-6 border-t border-line pt-8 sm:flex sm:gap-14">
            <div>
              <p className="text-4xl font-semibold tracking-tight">{tutor.gpa}<span className="text-xl text-muted">/100</span></p>
              <p className="text-sm text-muted">Promedio en la U</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-tight">{tutor.university}</p>
              <p className="text-sm text-muted">{tutor.year}</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-tight">{tutor.days.length}</p>
              <p className="text-sm text-muted">Días por semana</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-tight">{q(Math.min(...Object.values(tutor.prices)))}</p>
              <p className="text-sm text-muted">Desde (40 min)</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x grid gap-10 py-12 lg:grid-cols-[3fr_2fr]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="text-2xl font-semibold">Sobre {tutor.name.split(" ")[0]}</h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">{tutor.bio}</p>
            <p className="mt-3 text-sm text-muted">Da clases a: {tutor.levels.map((l) => LEVELS.find((x) => x.value === l)?.label).join(", ")}</p>
          </section>

          <figure className="border-l-4 border-brand pl-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">¿Por qué doy tutorías?</p>
            <blockquote className="mt-2 text-xl leading-snug">“{tutor.why}”</blockquote>
            <figcaption className="mt-2 text-sm text-muted">— {tutor.name}, {tutor.age} años</figcaption>
          </figure>

          <section>
            <h2 className="text-2xl font-semibold">Datos curiosos</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {tutor.funFacts.map((f) => (
                <li key={f} className="rounded-xl bg-cloud p-5">
                  <Sparkles className="h-5 w-5 text-brand" />
                  <p className="mt-3 text-[15px]">{f}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">¿En qué temas le ayudamos?</h2>
            <p className="mt-1 text-sm text-muted">
              Escoja todos los que necesite: los temas de una misma materia van en la misma clase y al mismo precio.
              {tutor.subjects.length > 1 && " Si escoge temas de dos materias, son dos clases."}
            </p>
            <div className="mt-4 space-y-4">
              {tutor.subjects.map((s) => (
                <div key={s}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{SUBJECTS.find((x) => x.value === s)?.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.filter((t) => t.subject === s && tutor.topics.includes(t.id)).map((t) => (
                      <button key={t.id} onClick={() => toggleTopic(t.id)} aria-pressed={topics.includes(t.id)} className={cn("chip", topics.includes(t.id) && "chip-on")}>
                        {t.label} <span className="text-xs opacity-70">· {t.area}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">Horario disponible</h2>
            <p className="mt-1 text-sm text-muted">Toque un cuadrito naranja para escoger día y hora.</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-separate border-spacing-[3px] text-xs sm:border-spacing-1 sm:text-sm">
                <thead>
                  <tr>
                    <th />
                    {DAYS.map((d) => <th key={d.value} className="pb-1 font-medium text-muted">{d.short}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {allHours.map((h) => (
                    <tr key={h}>
                      <td className="whitespace-nowrap pr-1 text-right text-muted sm:pr-2">{formatHour(h)}</td>
                      {DAYS.map((d) => {
                        const ok = tutor.days.includes(d.value) && tutor.hours.includes(h);
                        const on = slot?.day === d.value && slot.hour === h;
                        return (
                          <td key={d.value}>
                            <button
                              disabled={!ok}
                              onClick={() => setSlot({ day: d.value, hour: h })}
                              aria-label={`${d.label} ${formatHour(h)}${ok ? "" : " no disponible"}`}
                              className={cn(
                                "flex h-9 w-full items-center justify-center rounded transition-colors sm:h-10",
                                on ? "bg-brand text-white" : ok ? "bg-brand-soft hover:bg-brand/30" : "bg-cloud"
                              )}
                            >
                              {on && <Check className="h-4 w-4" />}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Reservar */}
        <aside id="agendar" ref={bookRef} className="scroll-mt-20 lg:sticky lg:top-20 lg:self-start">
          <div className="rounded-xl border border-line p-6">
            <h2 className="text-xl font-semibold">Agendar con {tutor.name.split(" ")[0]}</h2>

            <p className="mt-5 text-sm font-medium">Duración</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {DURATIONS.map((d) => (
                <button key={d.value} onClick={() => setDuration(d.value)} className={cn("relative rounded-lg border p-3 text-left", duration === d.value ? "border-brand bg-brand-soft" : "border-line hover:border-ink")}>
                  {d.value === rec && <span className="absolute -top-2.5 right-2 rounded-sm bg-brand px-2 py-0.5 text-[10px] font-bold uppercase text-white">Recomendado</span>}
                  <span className="block text-sm font-semibold">{d.label}</span>
                  <span className="text-sm text-muted">{q(tutor.prices[d.value])}</span>
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Estudiantes</p>
                <p className="text-xs text-muted">Extra: {EXTRA_STUDENT_DISCOUNT * 100} % de descuento</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setStudents(Math.max(1, students - 1))} className="rounded-full border border-line p-1.5 hover:border-ink" aria-label="Menos estudiantes"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center text-lg font-semibold">{students}</span>
                <button onClick={() => setStudents(Math.min(6, students + 1))} className="rounded-full border border-line p-1.5 hover:border-ink" aria-label="Más estudiantes"><Plus className="h-4 w-4" /></button>
              </div>
            </div>

            <p className="mt-5 text-sm font-medium">Clase en línea por</p>
            <div className="mt-2 flex gap-2">
              {PLATFORMS.map((pl) => (
                <button key={pl} onClick={() => setPlatform(pl)} className={cn("chip flex-1 justify-center px-3 py-1.5", platform === pl && "chip-on")}>{pl}</button>
              ))}
            </div>

            <div className="mt-6 space-y-1 border-t border-line pt-4 text-sm">
              {classSubjects.map((s) => (
                <p key={s.value} className="flex justify-between gap-4">
                  <span className="text-muted">{s.label}</span>
                  <span className="text-right">{topics.filter((id) => topicById(id)?.subject === s.value).map((id) => topicById(id)?.label).join(", ")}</span>
                </p>
              ))}
              {classes > 1 && <p className="flex justify-between"><span className="text-muted">Clases</span><span>{classes} × {q(perClass)}</span></p>}
              {slot && <p className="flex justify-between"><span className="text-muted">Horario</span><span>{DAYS.find((d) => d.value === slot.day)?.label}, {formatHour(slot.hour)}</span></p>}
              {students > 1 && <p className="flex justify-between text-brand"><span>Ahorro combo</span><span>−{q((base * students - perClass) * classes)}</span></p>}
              <p className="flex items-end justify-between pt-2"><span className="text-muted">Total</span><span className="text-3xl font-semibold">{q(total)}</span></p>
            </div>

            <HeardFrom className="mt-5" />
            <BookingButton request={request} className="btn-whatsapp mt-4 w-full">
              Agendar por WhatsApp
            </BookingButton>
            <p className="mt-3 text-center text-xs text-muted">Le escribe al coordinador de Tutores Pro GT. Él confirma con el tutor.</p>
          </div>
        </aside>
      </div>
      {/* Celular: barra fija para agendar sin buscar el botón */}
      {!bookVisible && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-muted">{tutor.name} · {DURATIONS.find((d) => d.value === duration)?.label}{classes > 1 ? ` · ${classes} clases` : ""}</p>
              <p className="text-xl font-semibold">{q(total)}</p>
            </div>
            <button onClick={() => bookRef.current?.scrollIntoView({ behavior: "smooth" })} className="btn-primary min-w-0 shrink-0 px-6">
              Agendar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
