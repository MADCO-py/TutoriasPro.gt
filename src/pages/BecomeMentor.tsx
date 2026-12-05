import { Clock3, Coins, BookOpen, Heart } from "lucide-react";
import { whatsappLink, GALLERY } from "@/data/site";

const BENEFITS = [
  { icon: Coins,    title: "Usted pone su precio",  text: "Gane su pisto mientras estudia, con tarifas recomendadas." },
  { icon: Clock3,   title: "Solo por las tardes",   text: "Escoja los días y horas que le queden, sin descuidar la U." },
  { icon: BookOpen, title: "Repase enseñando",      text: "Explicar es la mejor forma de dominar un tema." },
  { icon: Heart,    title: "Nosotros coordinamos",  text: "Le conseguimos estudiantes; usted solo se conecta y enseña." },
];

export function BecomeMentor() {
  const link = whatsappLink("¡Hola! Soy universitario y me interesa ser tutor en Tutores Pro GT. Estudio ______ en ______ y puedo dar ______.");
  return (
    <main>
      <section className="relative h-[60svh] min-h-[420px] overflow-hidden">
        <img src={GALLERY[1].image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative flex h-full flex-col items-center justify-center px-5 text-center text-white">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">¿Es bueno explicando?</h1>
          <p className="mt-3 max-w-xl text-lg text-white/90">Sea tutor de Tutores Pro GT. Para estudiantes de UVG, Landívar y Marroquín.</p>
          <a href={link} target="_blank" rel="noreferrer" className="btn-primary mt-7">Aplicar por WhatsApp</a>
        </div>
      </section>
      <section className="container-x grid gap-8 py-14 sm:py-20 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand"><Icon className="h-5 w-5" /></span>
            <p className="mt-4 text-lg font-semibold">{title}</p>
            <p className="mt-1 text-muted">{text}</p>
          </div>
        ))}
      </section>
      <section className="container-x pb-20">
        <div className="rounded-xl bg-cloud p-8 sm:p-12">
          <h2 className="section-title">¿Cómo aplico?</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-3">
            {["Nos escribe por WhatsApp con su carrera, universidad y materias.", "Tenemos una entrevista corta y una clase de prueba.", "Arma su perfil con su precio, horario y datos curiosos. ¡Listo!"].map((s, k) => (
              <li key={s} className="flex gap-4">
                <span className="text-4xl font-semibold text-brand">{k + 1}</span>
                <p className="pt-2">{s}</p>
              </li>
            ))}
          </ol>
          <a href={link} target="_blank" rel="noreferrer" className="btn-dark mt-8">Aplicar ahora</a>
        </div>
      </section>
    </main>
  );
}
