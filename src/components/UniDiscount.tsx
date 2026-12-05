import { GraduationCap, Building2, BookOpen, Users, BadgeCheck } from "lucide-react";
import { whatsappLink } from "@/data/site";
import { TUTORS } from "@/data/tutors";
import { UNI_DISCOUNT, UNI_EVENT, q } from "@/lib/pricing";
import { useGoToSection } from "@/lib/scroll";

// ─────────────────────────────────────────────────────────────
// Descuento para universitarios que llevan sus propias tutorías.
// Vale para CUALQUIER universidad. El % se cambia en src/lib/pricing.ts (UNI_DISCOUNT).
// ─────────────────────────────────────────────────────────────

const PCT = Math.round(UNI_DISCOUNT * 100);

const PERKS = [
  { icon: Building2,  title: "De cualquier universidad", text: "USAC, Landívar, UVG, Marroquín, Galileo, Mariano Gálvez… pública o privada, todas cuentan." },
  { icon: BookOpen,   title: "En todas las clases",      text: "Mate, Física y Química, cualquier curso y cualquier duración." },
  { icon: Users,      title: "Se suma al combo",         text: "Conéctese con sus cuates de la U: el segundo paga 50 % y encima el descuento." },
  { icon: BadgeCheck,     title: "Solo su carné",            text: "Mande foto de su carné vigente por WhatsApp y listo. Sin trámites." },
];

export function UniDiscount() {
  const goTo = useGoToSection();
  // Ejemplo con el precio de 1 hora más bajo de los tutores
  const base = Math.min(...TUTORS.map((t) => t.prices[60]));
  const withDiscount = base * (1 - UNI_DISCOUNT);

  const calculate = () => {
    window.dispatchEvent(new Event(UNI_EVENT));
    goTo("precios");
  };

  return (
    <section id="universitarios" className="container-x py-14 sm:py-20">
      <div className="grid overflow-hidden rounded-xl border border-line lg:grid-cols-[3fr_2fr]">
        {/* Texto */}
        <div className="p-6 sm:p-10">
          <p className="eyebrow flex items-center gap-2"><GraduationCap className="h-4 w-4" /> Descuento universitario</p>
          <h2 className="section-title mt-2 text-balance">¿Estudia en la U? Pague {PCT} % menos</h2>
          <p className="mt-3 max-w-xl text-muted">
            Si usted mismo lleva sus tutorías, le damos {PCT} % de descuento en todas sus clases.
            No importa en qué universidad estudie.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {PERKS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-brand-soft text-brand">
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button onClick={calculate} className="btn-primary">Calcular con descuento</button>
            <a
              href={whatsappLink(`¡Hola! Soy estudiante universitario y quisiera el descuento del ${PCT} % 🎓\n\nUniversidad y carrera: \nCurso que necesito: \n(Le mando foto de mi carné vigente 🪪)`)}
              target="_blank" rel="noreferrer"
              className="btn-ghost"
            >
              Pedir mi descuento por WhatsApp
            </a>
          </div>
        </div>

        {/* Ejemplo de precio */}
        <div className="flex flex-col justify-center gap-6 bg-panel p-6 text-white sm:p-10">
          <div>
            <p className="text-[64px] font-semibold leading-none tracking-tight text-brand sm:text-[88px]">−{PCT}%</p>
            <p className="mt-2 text-white/70">en cada clase, para universitarios</p>
          </div>
          <div className="rounded-lg bg-white/5 p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Ejemplo · 1 hora de clase</p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm text-white/50 line-through">{q(base)}</p>
                <p className="text-4xl font-semibold">{q(withDiscount)}</p>
              </div>
              <span className="rounded bg-brand px-2.5 py-1 text-xs font-bold uppercase text-white">Ahorra {q(base - withDiscount)}</span>
            </div>
          </div>
          <p className="text-xs text-white/50">Se confirma con su carné vigente. El descuento es para el universitario que recibe la clase.</p>
        </div>
      </div>
    </section>
  );
}
