import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Sun, Sunrise, Sunset, Moon, Info, RotateCcw } from "lucide-react";
import type { Day, Subject, TimeOfDay } from "@/types";
import { SUBJECTS, TIMES_OF_DAY, TOPICS, LEVELS, formatHour, daysLabel } from "@/data/subjects";
import { DayPicker } from "./DayPicker";
import { UNIVERSITIES } from "@/data/subjects";
import { matchTutors } from "@/lib/match";
import { priceFrom, q } from "@/lib/pricing";
import { BookingButton, HeardFrom } from "./BookingButton";
import { Initials } from "./Initials";
import { cn } from "@/lib/utils";

const TIME_ICONS = { manana: Sunrise, mediodia: Sun, tarde: Sunset, noche: Moon } as const;
const STEPS = ["Materia", "Horario", "Días", "Tema", "Su tutor"];

export function Quiz() {
  const [step, setStep] = useState(0);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [time, setTime] = useState<TimeOfDay | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [days, setDays] = useState<Day[]>([]);

  const topics = TOPICS.filter((t) => t.subject === subject);
  const results = useMemo(
    () => (subject && time ? matchTutors(subject, time, topic, days) : []),
    [subject, time, topic, days]
  );
  const best = results[0];
  const others = results.slice(1).filter((r) => r.topicOk);
  const topicLabel = TOPICS.find((t) => t.id === topic)?.label;
  const timeMeta = TIMES_OF_DAY.find((t) => t.value === time);

  const profileLink = (slug: string) => {
    const p = new URLSearchParams();
    if (topic) p.set("tema", topic);
    if (days.length) p.set("dias", days.join(","));
    const qs = p.toString();
    return `/tutor/${slug}${qs ? `?${qs}` : ""}`;
  };
  const reset = () => { setStep(0); setSubject(null); setTime(null); setTopic(null); setDays([]); };

  const Option = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full flex-col items-center gap-2 rounded-lg border bg-surface p-4 text-center transition-all hover:-translate-y-0.5 hover:shadow-md sm:flex-row sm:gap-4 sm:p-5 sm:text-left",
        on ? "border-brand ring-2 ring-brand/30" : "border-line"
      )}
    >
      {children}
    </button>
  );

  return (
    <section id="test" className="bg-cloud py-14 sm:py-20">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Test rápido</p>
          <h2 className="section-title mt-2">Encuentre al tutor ideal en 30 segundos</h2>
          <p className="mt-3 text-muted">Tres preguntitas y le decimos quién le cae al pelo a su patojo.</p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-xl bg-surface p-5 shadow-sm sm:mt-10 sm:p-10">
          {/* Barra de progreso */}
          <div className="mb-8 flex items-center gap-2">
            {STEPS.map((s, k) => (
              <div key={s} className="flex-1">
                <div className={cn("h-1 rounded-full transition-colors", k <= step ? "bg-brand" : "bg-line")} />
                <p className={cn("mt-2 hidden text-xs font-medium sm:block", k <= step ? "text-ink" : "text-muted")}>{k + 1}. {s}</p>
              </div>
            ))}
          </div>
          <p className="-mt-5 mb-6 text-xs font-medium text-muted sm:hidden">Paso {step + 1} de {STEPS.length} · <span className="text-ink">{STEPS[step]}</span></p>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {step === 0 && (
                <>
                  <h3 className="text-xl font-semibold">¿En qué materia necesita ayuda?</h3>
                  <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                    {SUBJECTS.map(({ value, label, icon: Icon }) => (
                      <Option key={value} on={subject === value} onClick={() => { setSubject(value); setTopic(null); setStep(1); }}>
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
                        <span className="font-semibold">{label}</span>
                      </Option>
                    ))}
                  </div>
                </>
              )}

              {step === 1 && (
                <>
                  <h3 className="text-xl font-semibold">¿A qué hora le queda mejor?</h3>
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
                    {TIMES_OF_DAY.map(({ value, label, range }) => {
                      const Icon = TIME_ICONS[value];
                      return (
                        <Option key={value} on={time === value} onClick={() => { setTime(value); setStep(2); }}>
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
                          <span>
                            <span className="block font-semibold">{label}</span>
                            <span className="text-sm text-muted">{range}</span>
                          </span>
                        </Option>
                      );
                    })}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h3 className="text-xl font-semibold">¿Qué días le quedan?</h3>
                  <p className="mt-1 text-sm text-muted">Puede escoger uno, varios o cualquier día.</p>
                  <div className="mt-5"><DayPicker value={days} onChange={setDays} /></div>
                  <button onClick={() => setStep(3)} className="btn-primary mt-6">
                    Continuar · {daysLabel(days)}
                  </button>
                </>
              )}

              {step === 3 && (
                <>
                  <h3 className="text-xl font-semibold">¿Qué tema le está costando?</h3>
                  <div className="mt-5 space-y-5">
                    {LEVELS.map((lv) => {
                      const list = topics.filter((t) => t.level === lv.value);
                      if (!list.length) return null;
                      return (
                        <div key={lv.value}>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{lv.label}</p>
                          <div className="flex flex-wrap gap-2">
                            {list.map((t) => (
                              <button key={t.id} onClick={() => { setTopic(t.id); setStep(4); }} className={cn("chip", topic === t.id && "chip-on")}>
                                {t.icons[0] && (() => { const I = t.icons[0]; return <I className="h-3.5 w-3.5" />; })()}
                                {t.label} <span className="text-xs opacity-70">· {t.area}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                    <button onClick={() => { setTopic(null); setStep(4); }} className="text-sm font-medium text-brand hover:underline">
                      No estoy seguro, ver todos →
                    </button>
                  </div>
                </>
              )}

              {step === 4 && best && (
                <>
                  {!best.timeOk && timeMeta && (
                    <div className="mb-5 flex gap-3 rounded-lg bg-brand-soft p-4 text-sm">
                      <Info className="h-5 w-5 shrink-0 text-brand" />
                      <p>
                        Por ahora nuestros tutores dan clases <b>por la tarde</b> (2 a 6 PM), no en la {timeMeta.label.toLowerCase()}.
                        Estos son los que mejor le quedan. Si necesita otro horario, escríbanos y le buscamos opción.
                      </p>
                    </div>
                  )}
                  {best.timeOk && !best.dayOk && (
                    <div className="mb-5 flex gap-3 rounded-lg bg-brand-soft p-4 text-sm">
                      <Info className="h-5 w-5 shrink-0 text-brand" />
                      <p>Ningún tutor de esta materia tiene libre <b>{daysLabel(days).toLowerCase()}</b> por ahora. Le mostramos el que mejor le queda; escríbanos y buscamos opción.</p>
                    </div>
                  )}
                  <p className="eyebrow">Su tutor ideal{topicLabel ? ` para ${topicLabel}` : ""}</p>
                  <div className="mt-4 flex flex-col gap-5 rounded-lg border border-brand p-6 sm:flex-row sm:items-center">
                    <Initials name={best.tutor.name} className="h-20 w-20 text-2xl" />
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold">{best.tutor.name}</h3>
                      <p className="text-sm text-muted">
                        {best.tutor.career} · {UNIVERSITIES.find((u) => u.value === best.tutor.university)?.label}
                      </p>
                      <p className="mt-2">{best.tutor.tagline}</p>
                      <p className="mt-2 flex flex-wrap gap-x-4 text-sm text-muted">
                        <span className="flex items-center gap-1"><Check className="h-4 w-4 text-brand" /> {formatHour(best.tutor.hours[0])} – {formatHour(best.tutor.hours[best.tutor.hours.length - 1] + 1)}</span>
                        <span className="flex items-center gap-1"><Check className="h-4 w-4 text-brand" /> {daysLabel(days.length ? best.tutor.days.filter((d) => days.includes(d)) : best.tutor.days)}</span>
                        <span className="flex items-center gap-1"><Check className="h-4 w-4 text-brand" /> Desde {q(priceFrom(best.tutor))}</span>
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Link to={profileLink(best.tutor.slug)} className="btn-primary">Ver perfil y agendar</Link>
                    <BookingButton
                      className="btn-whatsapp"
                      request={{
                        source: "Test",
                        classes: [{
                          subject: SUBJECTS.find((s) => s.value === subject)?.label,
                          tutor: best.tutor.name,
                          topics: topicLabel ? [topicLabel] : [],
                          when: `${timeMeta?.label ?? ""}${timeMeta && !best.timeOk ? " (pidió este horario; el tutor da por la tarde)" : ""}`,
                          duration: "1 hora",
                          price: best.tutor.prices[60],
                        }],
                        students: 1,
                        days,
                        total: best.tutor.prices[60],
                      }}
                    >
                      Escribir por WhatsApp
                    </BookingButton>
                  </div>
                  <HeardFrom className="mt-4" />

                  {others.length > 0 && (
                    <div className="mt-8">
                      <p className="text-sm font-semibold text-muted">También le pueden servir</p>
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {others.map(({ tutor }) => (
                          <Link key={tutor.id} to={profileLink(tutor.slug)} className="flex items-center gap-3 rounded-lg border border-line p-4 hover:border-ink">
                            <Initials name={tutor.name} className="h-11 w-11" />
                            <div>
                              <p className="font-semibold">{tutor.name}</p>
                              <p className="text-sm text-muted">{tutor.university} · desde {q(priceFrom(tutor))}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
              {step === 4 && !best && (
                <p className="text-muted">Todavía no tenemos tutor para eso. Escríbanos y se lo conseguimos.</p>
              )}
            </motion.div>
          </AnimatePresence>

          {step > 0 && (
            <div className="mt-8 flex justify-between border-t border-line pt-5 text-sm">
              <button onClick={() => setStep(step - 1)} className="flex items-center gap-1 font-medium text-muted hover:text-ink">
                <ArrowLeft className="h-4 w-4" /> Atrás
              </button>
              <button onClick={reset} className="flex items-center gap-1 font-medium text-muted hover:text-ink">
                <RotateCcw className="h-4 w-4" /> Empezar de nuevo
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
