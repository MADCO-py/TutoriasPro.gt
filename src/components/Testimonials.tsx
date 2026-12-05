import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { Initials } from "./Initials";

export function Testimonials() {
  return (
    <section id="comentarios" className="bg-cloud py-14 sm:py-20">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">Comentarios</p>
          <h2 className="section-title mt-2">Lo que dicen los papás</h2>
          <p className="mt-2 text-muted">Familias que ya recibieron tutorías con Tutores Pro GT.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-xl bg-surface p-6 transition-shadow hover:shadow-lg">
              <Quote className="h-7 w-7 fill-brand/15 text-brand" />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed">“{t.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <Initials name={t.name} className="h-10 w-10 bg-ink text-sm text-surface" />
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-sm text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
