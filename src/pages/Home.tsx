import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Hero } from "@/components/Hero";
import { Trust } from "@/components/Trust";
import { Quiz } from "@/components/Quiz";
import { Directory } from "@/components/Directory";
import { Calculator } from "@/components/Calculator";
import { HowItWorks } from "@/components/HowItWorks";
import { RealStudents } from "@/components/RealStudents";
import { Testimonials } from "@/components/Testimonials";
import { ExamTeaser } from "@/components/ExamTeaser";
import { UniDiscount } from "@/components/UniDiscount";
import { GALLERY, whatsappLink } from "@/data/site";

export function Home() {
  const { state } = useLocation() as { state: { scrollTo?: string } | null };

  // Si venimos de otra página con "bajar a sección", bajamos al cargar
  useEffect(() => {
    if (state?.scrollTo) {
      setTimeout(() => document.getElementById(state.scrollTo!)?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [state]);

  return (
    <main>
      <Hero />
      <Trust />
      <HowItWorks />
      <Quiz />
      <ExamTeaser />
      <Directory />
      <Calculator />
      <UniDiscount />

      {/* Tarjetas grandes estilo Tesla */}
      <section className="container-x grid gap-5 pb-14 sm:pb-20 lg:grid-cols-2">
        <div className="relative h-[380px] overflow-hidden rounded-xl sm:h-[440px]">
          <img src={GALLERY[2].image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-0 p-6 text-white sm:p-8">
            <p className="text-sm font-medium text-white/80">Combo hermanos</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">El segundo, a mitad de precio</h3>
            <p className="mt-2 text-white/85">Conecte a sus dos patojos en la misma tutoría y el segundo paga solo el 50 %.</p>
            <a href={whatsappLink("¡Hola! Me interesa el combo hermanos (50 % de descuento).")} target="_blank" rel="noreferrer" className="btn-primary mt-5">Quiero el combo</a>
          </div>
        </div>
        <div className="relative h-[380px] overflow-hidden rounded-xl sm:h-[440px]">
          <img src={GALLERY[0].image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-0 p-6 text-white sm:p-8">
            <p className="text-sm font-medium text-white/80">Para universitarios</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">¿Es bueno explicando?</h3>
            <p className="mt-2 text-white/85">Gane su pisto dando tutorías por las tardes. Usted pone su precio.</p>
            <Link to="/quiero-ser-tutor" className="btn-light mt-5">Quiero ser tutor</Link>
          </div>
        </div>
      </section>

      <RealStudents />
      <Testimonials />
    </main>
  );
}
