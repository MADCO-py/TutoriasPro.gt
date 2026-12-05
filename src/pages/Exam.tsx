import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X, ArrowRight, RotateCcw, Timer, ListOrdered, TrendingUp } from "lucide-react";
import type { Subject } from "@/types";
import { EXAMS, examVerdict, levelOf } from "@/data/exam";
import { SUBJECTS, topicById } from "@/data/subjects";
import { whatsappLink } from "@/data/site";
import { planSessions } from "@/lib/pricing";
import { Initials } from "@/components/Initials";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D"];

export function Exam() {
  const [params, setParams] = useSearchParams();
  const initial = params.get("materia") as Subject | null;
  const [subject, setSubject] = useState<Subject | null>(initial && EXAMS[initial] ? initial : null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, [subject]);

  const questions = subject ? EXAMS[subject] : [];
  const done = subject !== null && answers.length === questions.length;
  const subjectLabel = SUBJECTS.find((s) => s.value === subject)?.label ?? "";

  const start = (s: Subject) => {
    setSubject(s); setIndex(0); setAnswers([]); setPicked(null);
    setParams({ materia: s }, { replace: true });
  };
  const restart = () => { setSubject(null); setParams({}, { replace: true }); };

  const pick = (k: number) => { if (picked === null) setPicked(k); };
  const next = () => {
    if (picked === null) return;
    setAnswers((a) => [...a, picked]);
    setPicked(null);
    setIndex((i) => i + 1);
  };

  // ── Inicio: escoger materia ────────────────────────────────
  if (!subject) {
    return (
      <main className="container-x py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Prueba gratis</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">¿Su patojo necesita tutoría?</h1>
          <p className="mt-4 text-lg text-muted">
            11 preguntas, de la más fácil a la más difícil. Al final le decimos qué tan bien va y qué temas conviene reforzar.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-1.5"><ListOrdered className="h-4 w-4 text-brand" /> 11 preguntas</span>
            <span className="flex items-center gap-1.5"><Timer className="h-4 w-4 text-brand" /> Unos 5 minutos</span>
            <span className="flex items-center gap-1.5"><TrendingUp className="h-4 w-4 text-brand" /> Básico → Avanzado</span>
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {SUBJECTS.map(({ value, label, icon: Icon }) => (
            <button
              key={value} onClick={() => start(value)}
              className="group flex flex-col items-start rounded-md border border-line p-6 text-left transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand"><Icon className="h-6 w-6" /></span>
              <span className="mt-4 text-xl font-semibold">{label}</span>
              <span className="mt-1 text-sm text-muted">
                {[...new Set(EXAMS[value].map((q) => topicById(q.topic)?.label))].slice(0, 4).join(" · ")}
              </span>
              <span className="mt-5 flex items-center gap-1 text-sm font-semibold text-brand">
                Empezar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
        <p className="mt-10 text-center text-xs text-muted">Es una prueba aproximada para orientarse, no un examen oficial.</p>
      </main>
    );
  }

  // ── Resultado ──────────────────────────────────────────────
  if (done) return <Result subject={subject} subjectLabel={subjectLabel} answers={answers} onRetry={() => start(subject)} onOther={restart} />;

  // ── Pregunta ───────────────────────────────────────────────
  const question = questions[index];
  const correct = picked !== null && picked === question.answer;

  return (
    <main className="container-x py-12">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between text-sm">
          <button onClick={restart} className="font-medium text-muted hover:text-ink">← Cambiar materia</button>
          <span className="font-medium">Prueba de {subjectLabel}</span>
        </div>

        {/* Progreso: 11 rayitas */}
        <div className="mt-5 flex gap-1" aria-label={`Pregunta ${index + 1} de ${questions.length}`}>
          {questions.map((q, k) => (
            <span key={k} className={cn("h-1.5 flex-1 rounded-sm",
              k < answers.length ? (answers[k] === q.answer ? "bg-brand" : "bg-ink/70")
              : k === index ? "bg-brand/40" : "bg-line")} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={index} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.22 }}>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold uppercase tracking-wider">
              <span className="whitespace-nowrap text-muted">Pregunta {index + 1} de {questions.length}</span>
              <span className={cn("rounded-sm px-2 py-0.5",
                levelOf(index) === "Básico" ? "bg-cloud text-ink" : levelOf(index) === "Intermedio" ? "bg-brand-soft text-brand-dark" : "bg-brand text-white")}>
                {levelOf(index)}
              </span>
              <span className="basis-full text-muted sm:basis-auto"><span className="hidden sm:inline">· </span>{topicById(question.topic)?.label}</span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold leading-snug sm:text-3xl">{question.q}</h2>

            <div className="mt-6 grid gap-2.5">
              {question.options.map((opt, k) => {
                const isAnswer = k === question.answer;
                const isPicked = k === picked;
                return (
                  <button
                    key={k} onClick={() => pick(k)} disabled={picked !== null}
                    className={cn(
                      "flex items-center gap-4 rounded border p-4 text-left text-lg transition-colors",
                      picked === null && "border-line hover:border-ink",
                      picked !== null && isAnswer && "border-brand bg-brand-soft",
                      picked !== null && isPicked && !isAnswer && "border-ink bg-cloud",
                      picked !== null && !isAnswer && !isPicked && "border-line opacity-50"
                    )}
                  >
                    <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded text-sm font-semibold",
                      picked !== null && isAnswer ? "bg-brand text-white" : picked !== null && isPicked ? "bg-ink text-surface" : "bg-cloud")}>
                      {picked !== null && isAnswer ? <Check className="h-4 w-4" /> : picked !== null && isPicked ? <X className="h-4 w-4" /> : LETTERS[k]}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
                <p className={cn("font-semibold", correct ? "text-brand" : "text-ink")}>{correct ? "¡Correcto! 🎉" : "Casi…"}</p>
                <p className="mt-1 text-muted">{question.explain}</p>
                <button onClick={next} className="btn-primary mt-5">
                  {index + 1 === questions.length ? "Ver mi resultado" : "Siguiente pregunta"} <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

function Result({ subject, subjectLabel, answers, onRetry, onOther }: {
  subject: Subject; subjectLabel: string; answers: number[]; onRetry: () => void; onOther: () => void;
}) {
  const questions = EXAMS[subject];
  const score = answers.filter((a, k) => a === questions[k].answer).length;
  const verdict = examVerdict(score);

  const levels = (["Básico", "Intermedio", "Avanzado"] as const).map((lv) => {
    const idx = questions.map((_, k) => k).filter((k) => levelOf(k) === lv);
    return { lv, total: idx.length, ok: idx.filter((k) => answers[k] === questions[k].answer).length };
  });

  // Temas fallados (sin repetir), en orden de dificultad
  const missed = [...new Set(questions.filter((q, k) => answers[k] !== q.answer).map((q) => q.topic))];
  const suggestion = missed.length ? planSessions(missed)[0] : null;

  const message = [
    `¡Hola! Hicimos la prueba de ${subjectLabel} en Tutores Pro GT.`,
    `Resultado: ${score}/11 — ${verdict.title}`,
    missed.length ? `Temas para reforzar: ${missed.map((id) => topicById(id)?.label).join(", ")}` : "",
    suggestion ? `Nos recomendaron a ${suggestion.tutor.name}.` : "",
    "Quisiera información para una tutoría.",
  ].filter(Boolean).join("\n");

  return (
    <main className="container-x py-12">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
        <p className="eyebrow">Resultado · {subjectLabel}</p>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-7xl font-semibold tracking-tight">{score}<span className="text-3xl text-muted">/11</span></p>
            <h1 className="mt-2 text-3xl font-semibold">{verdict.title}</h1>
          </div>
          <span className={cn("self-start rounded-sm px-3 py-1.5 text-sm font-semibold sm:self-auto",
            score <= 7 ? "bg-brand text-white" : "bg-ink text-surface")}>{verdict.tag}</span>
        </div>
        <p className="mt-4 max-w-2xl text-lg text-muted">{verdict.text}</p>

        {/* Por nivel */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {levels.map(({ lv, total, ok }) => (
            <div key={lv} className="rounded-md bg-cloud p-4">
              <p className="text-sm font-medium text-muted">{lv}</p>
              <p className="mt-1 text-2xl font-semibold">{ok}/{total}</p>
              <div className="mt-2 flex gap-1">
                {Array.from({ length: total }, (_, k) => <span key={k} className={cn("h-1.5 flex-1 rounded-sm", k < ok ? "bg-brand" : "bg-line")} />)}
              </div>
            </div>
          ))}
        </div>

        {missed.length > 0 && (
          <div className="mt-8">
            <p className="font-semibold">Temas para reforzar</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {missed.map((id) => {
                const t = topicById(id);
                const Icon = t?.icons[0];
                return (
                  <span key={id} className="inline-flex items-center gap-1.5 rounded border border-line px-3 py-1.5 text-sm">
                    {Icon && <Icon className="h-3.5 w-3.5 text-brand" />} {t?.label} <span className="text-muted">· {t?.area}</span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {suggestion && (
          <div className="mt-8 flex flex-col gap-5 rounded-md border border-brand p-6 sm:flex-row sm:items-center">
            <Initials name={suggestion.tutor.name} className="h-16 w-16 text-xl" />
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">Le recomendamos</p>
              <p className="text-xl font-semibold">{suggestion.tutor.name}</p>
              <p className="text-sm text-muted">{suggestion.tutor.career} · {suggestion.tutor.university} · {suggestion.tutor.age} años</p>
            </div>
            <Link to={`/tutor/${suggestion.tutor.slug}?tema=${suggestion.topics[0]}`} className="btn-primary">Ver perfil</Link>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={whatsappLink(message)} target="_blank" rel="noreferrer" className="btn-whatsapp">Enviar resultado por WhatsApp</a>
          <button onClick={onOther} className="btn-ghost">Probar otra materia</button>
          <button onClick={onRetry} className="btn-ghost"><RotateCcw className="h-4 w-4" /> Repetir</button>
        </div>
        <p className="mt-8 text-xs text-muted">Es una prueba aproximada para orientarse, no un examen oficial.</p>
      </motion.div>
    </main>
  );
}
