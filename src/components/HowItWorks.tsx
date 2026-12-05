import { Search, MessageCircle, MonitorPlay, ShieldCheck } from "lucide-react";
import { useGoToSection } from "@/lib/scroll";

const STEPS = [
  { icon: Search,        title: "Escoja",          text: "Haga el test de 30 segundos o filtre por materia, día y precio." },
  { icon: MessageCircle, title: "Agende",          text: "Nos escribe por WhatsApp. Nosotros coordinamos todo con el tutor." },
  { icon: MonitorPlay,   title: "Se conecta",      text: "Su patojo recibe la clase por Zoom, Teams o Discord, desde la casa." },
];

export function HowItWorks() {
  const goTo = useGoToSection();
  return (
    <section className="container-x pb-14 pt-2 sm:pb-20 sm:pt-4">
      <div className="grid gap-8 rounded-md border border-line p-6 sm:gap-10 sm:p-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">Así de fácil</p>
          <h2 className="section-title mt-2">Tres pasos y listo</h2>
          <p className="mt-3 flex items-start gap-2 text-sm text-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            Usted habla siempre con un coordinador, no con desconocidos. Sabemos quién da cada clase.
          </p>
          <button onClick={() => goTo("test")} className="btn-primary mt-6">Empezar el test</button>
        </div>
        <ol className="grid gap-6 sm:grid-cols-3 sm:gap-8">
          {STEPS.map(({ icon: Icon, title, text }, k) => (
            <li key={title} className="flex gap-4 sm:block">
              <div className="flex items-center gap-3">
                <span className="w-8 text-4xl font-semibold tracking-tight text-brand sm:w-auto sm:text-5xl">{k + 1}</span>
                <Icon className="hidden h-5 w-5 text-ink sm:block" />
              </div>
              <div>
                <p className="flex items-center gap-2 text-lg font-semibold sm:mt-3"><Icon className="h-4 w-4 text-ink sm:hidden" />{title}</p>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
