import { GraduationCap, MonitorSmartphone, Clock3, Award } from "lucide-react";
import { GALLERY } from "@/data/site";
import { UNIVERSITIES } from "@/data/subjects";
import { TUTORS } from "@/data/tutors";
import { useGoToSection } from "@/lib/scroll";

const PILLARS = [
  { icon: GraduationCap,     title: "Estudiantes reconocidos", text: "Tutores de las mejores universidades del país, entrevistados uno por uno." },
  { icon: MonitorSmartphone, title: "Clases en línea",         text: "Desde la casa, por Zoom, Teams o Discord. Sin tráfico ni vueltas." },
  { icon: Clock3,            title: "Por las tardes",          text: "De 2 a 6 PM: sale del cole, almuerza y se conecta." },
  { icon: Award,             title: "Buenos puntos asegurados", text: "Repasos enfocados en lo que viene en el parcial." },
];

export function Trust() {
  const goTo = useGoToSection();
  const subjects = new Set(TUTORS.flatMap((t) => t.subjects)).size;

  return (
    <section className="container-x py-8 sm:py-12">
      {/* Panel estilo Tesla: texto a la izquierda, foto a la derecha */}
      <div className="grid overflow-hidden rounded-lg bg-cloud lg:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-center p-6 sm:p-12">
          <p className="eyebrow">Confianza chapina</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Aprenden con los <span className="text-brand">mejores de la U</span>
          </h2>
          <p className="mt-3 text-muted">Tutores estudiantes de:</p>
          <ul className="mt-2 space-y-1 text-lg font-medium">
            {UNIVERSITIES.map((u) => (
              <li key={u.value} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" /> {u.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-6 sm:gap-10">
            <div>
              <p className="text-4xl font-semibold tracking-tight">{TUTORS.length}</p>
              <p className="text-sm text-muted">Tutores activos</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-tight">{subjects}</p>
              <p className="text-sm text-muted">Materias</p>
            </div>
            <div>
              <p className="text-4xl font-semibold tracking-tight">50%</p>
              <p className="text-sm text-muted">Desc. por hermano</p>
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
            <button onClick={() => goTo("tutores")} className="btn-dark">Ver tutores</button>
            <button onClick={() => goTo("precios")} className="btn bg-surface text-ink hover:bg-line">Calcular precio</button>
          </div>
        </div>
        <div className="grid min-h-[320px] grid-cols-2 grid-rows-2 gap-1">
          {GALLERY.map((g) => (
            <div key={g.image} className="group relative overflow-hidden">
              <img src={g.image} alt={g.label} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute bottom-3 left-3 rounded bg-white/90 px-2.5 py-1 text-xs font-medium text-navy">{g.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4">
        {PILLARS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
