import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SUBJECTS } from "@/data/subjects";
import { EXAMS } from "@/data/exam";

// Invitación a la prueba gratis de 11 preguntas
export function ExamTeaser() {
  const sample = EXAMS.fisica[2];
  return (
    <section className="container-x py-14 sm:py-20">
      <div className="grid overflow-hidden rounded-md bg-panel text-white lg:grid-cols-2">
        <div className="p-6 sm:p-12">
          <p className="eyebrow">Prueba gratis · 5 minutos</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-[40px]">¿Su patojo necesita tutoría? Averígüelo aquí.</h2>
          <p className="mt-4 text-white/70">
            11 preguntas de la más fácil a la más difícil. Al final le decimos su nivel, qué temas reforzar y qué tutor le conviene.
          </p>
          <div className="mt-8 grid gap-2 sm:flex sm:flex-wrap">
            {SUBJECTS.map(({ value, label, icon: Icon }) => (
              <Link key={value} to={`/prueba?materia=${value}`} className="group inline-flex items-center gap-2 rounded bg-white/10 px-4 py-3 sm:py-2.5 text-sm font-medium transition-colors hover:bg-brand">
                <Icon className="h-4 w-4" /> Prueba de {label}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Vista previa de una pregunta */}
        <div className="hidden items-center bg-white/5 p-8 sm:flex sm:p-12">
          <div className="w-full rounded-md bg-surface p-6 text-ink shadow-2xl">
            <div className="flex gap-1">
              {Array.from({ length: 11 }, (_, k) => <span key={k} className={`h-1.5 flex-1 rounded-sm ${k < 2 ? "bg-brand" : k === 2 ? "bg-brand/40" : "bg-line"}`} />)}
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Pregunta 3 de 11 · Física</p>
            <p className="mt-2 text-lg font-semibold leading-snug">{sample.q}</p>
            <div className="mt-4 grid gap-2">
              {sample.options.map((o, k) => (
                <div key={o} className="flex items-center gap-3 rounded border border-line px-3 py-2.5 text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded bg-cloud text-xs font-semibold">{"ABCD"[k]}</span> {o}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
