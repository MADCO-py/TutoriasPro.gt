import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES, whatsappLink } from "@/data/site";
import { useGoToSection } from "@/lib/scroll";

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const goTo = useGoToSection();
  const n = HERO_SLIDES.length;
  const slide = HERO_SLIDES[i];

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), 6500);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <section
      className="relative h-[calc(100svh-117px)] min-h-[520px] overflow-hidden bg-navy"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrusel"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={slide.image}
          src={slide.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </AnimatePresence>
      {/* Degradados para que el texto se lea sobre cualquier foto */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/50" />

      <div className="relative z-10 flex h-full flex-col items-center px-5 pt-[9vh] text-center text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">{slide.title}</h1>
            <p className="mx-auto mt-3 max-w-xl text-balance text-base text-white/90 sm:text-lg">{slide.subtitle}</p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
          <button onClick={() => goTo("test")} className="btn-primary w-full max-w-[300px] sm:w-auto">
            Encontrar tutor en 30 s
          </button>
          <a
            href={whatsappLink("¡Hola! Quisiera información sobre las tutorías de Tutores Pro GT.")}
            target="_blank" rel="noreferrer"
            className="btn-light w-full max-w-[300px] sm:w-auto"
          >
            Escribanos por WhatsApp
          </a>
        </div>

        <div className="mt-auto mb-8 flex items-center gap-2">
          {HERO_SLIDES.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Foto ${k + 1}`}
              className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={() => setI((i - 1 + n) % n)}
        aria-label="Foto anterior"
        className="absolute left-5 top-1/2 z-10 hidden -translate-y-1/2 rounded bg-white/90 p-2 text-navy hover:bg-white sm:block"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => setI((i + 1) % n)}
        aria-label="Foto siguiente"
        className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 rounded bg-white/90 p-2 text-navy hover:bg-white sm:block"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </section>
  );
}
