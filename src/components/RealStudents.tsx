import { Link } from "react-router-dom";
import { Users, BookOpenCheck, HeartHandshake } from "lucide-react";
import { TUTORS } from "@/data/tutors";
import { COORDINATOR, whatsappLink } from "@/data/site";
import { Initials } from "./Initials";

const POINTS = [
  { icon: BookOpenCheck,  title: "Acaban de pasar esos cursos", text: "Se acuerdan de qué cuesta y cómo se entiende, porque lo vivieron hace poco." },
  { icon: Users,          title: "Pocos tutores, bien escogidos", text: "No somos una plataforma con miles de desconocidos. Son pocos y los conocemos a todos." },
  { icon: HeartHandshake, title: "Trato cercano", text: "Jóvenes que hablan el mismo idioma que su patojo: le cae bien y le pone ganas." },
];

export function RealStudents() {
  return (
    <section className="container-x py-14 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Quiénes somos</p>
          <h2 className="section-title mt-2">No somos una empresa gigante. Somos estudiantes chapines.</h2>
          <p className="mt-4 text-lg text-muted">
            Universitarios que van unos años adelante de su patojo, explicándole como un hermano mayor que sí sabe.
          </p>
          <ul className="mt-8 space-y-6">
            {POINTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-0.5 text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-5">
          {/* El equipo, como fichas de estudiantes */}
          <div className="rounded-md bg-cloud p-6">
            <p className="text-sm font-semibold">El equipo</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {TUTORS.map((t) => (
                <li key={t.id}>
                  <Link to={`/tutor/${t.slug}`} className="flex items-center gap-3 rounded bg-surface p-3 transition-shadow hover:shadow-md">
                    <Initials name={t.name} className="h-11 w-11" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{t.name}, {t.age}</p>
                      <p className="truncate text-xs text-muted">{t.career.replace("Ingeniería", "Ing.").replace("Licenciatura en", "Lic.")} · {t.university}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mensaje del coordinador */}
          <figure className="rounded-md bg-panel p-6 text-white">
            <blockquote className="text-lg leading-relaxed">“{COORDINATOR.message}”</blockquote>
            <figcaption className="mt-5 flex items-center justify-between gap-4">
              <span>
                <span className="block font-semibold">{COORDINATOR.name || "El coordinador"}</span>
                <span className="text-sm text-white/60">{COORDINATOR.role}</span>
              </span>
              <a href={whatsappLink("¡Hola! Quisiera hablar con el coordinador de Tutores Pro GT.")} target="_blank" rel="noreferrer" className="btn shrink-0 min-w-0 bg-white text-navy hover:bg-white/90">
                Hablar conmigo
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
