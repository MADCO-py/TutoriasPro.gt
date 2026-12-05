import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { Logo } from "./Navbar";
import { PHONE_DISPLAY, whatsappLink } from "@/data/site";
import { UNIVERSITIES } from "@/data/subjects";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">Tutorías de Matemática, Física y Química con estudiantes universitarios de Guatemala.</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Nuestros tutores estudian en</p>
          <ul className="mt-2 space-y-1 text-muted">
            {UNIVERSITIES.map((u) => <li key={u.value}>{u.label}</li>)}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Contacto</p>
          <a href={whatsappLink("¡Hola! Quisiera información sobre las tutorías.")} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 text-lg font-semibold text-brand hover:underline">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
          <p className="mt-1 text-muted">WhatsApp · Lunes a sábado</p>
          <Link to="/quiero-ser-tutor" className="mt-3 inline-block text-muted underline hover:text-ink">¿Es universitario? Sea tutor</Link>
        </div>
      </div>
      <p className="container-x border-t border-line pb-24 pt-5 text-xs text-muted">
        Tutores Pro GT © {new Date().getFullYear()} · Los tutores son estudiantes independientes; las universidades mencionadas no están afiliadas a este servicio.
      </p>
    </footer>
  );
}
