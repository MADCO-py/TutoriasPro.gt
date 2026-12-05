import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, Sun, Moon } from "lucide-react";
import { LOGO_SRC, PHONE_DISPLAY, whatsappLink } from "@/data/site";
import { useGoToSection } from "@/lib/scroll";
import { useTheme } from "@/lib/theme";

const LINKS = [
  { href: "test",      label: "Test" },
  { href: "tutores",   label: "Tutores" },
  { href: "precios",   label: "Precios" },
  { href: "/prueba", label: "Prueba gratis", route: true },
  { href: "/quiero-ser-tutor", label: "Ser tutor", route: true },
];

export function Logo() {
  if (LOGO_SRC) {
    return (
      <Link to="/" aria-label="Tutores Pro GT, inicio">
        <img src={import.meta.env.BASE_URL + LOGO_SRC.replace(/^\//, "")} alt="Tutores Pro GT" width={553} height={144} className="h-10 w-auto sm:h-11 dark:hidden" />
        <img src={import.meta.env.BASE_URL + "logo-dark.webp"} alt="Tutores Pro GT" width={553} height={144} className="hidden h-10 w-auto sm:h-11 dark:block" />
      </Link>
    );
  }
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Tutores Pro GT, inicio">
      <span className="text-[15px] font-bold uppercase tracking-[0.32em] text-ink">Tutores Pro</span>
      <span className="rounded bg-brand px-1.5 py-0.5 text-[11px] font-bold tracking-wider text-white">GT</span>
    </Link>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggle}
      className={"rounded p-2 text-ink hover:bg-cloud " + className}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
    >
      {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const goTo = useGoToSection();

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur">
      <div className="container-x flex h-14 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) =>
            l.route ? (
              <Link key={l.href} to={l.href} className="rounded px-4 py-1.5 text-sm font-medium text-ink hover:bg-cloud">
                {l.label}
              </Link>
            ) : (
              <button key={l.href} onClick={() => goTo(l.href)} className="rounded px-4 py-1.5 text-sm font-medium text-ink hover:bg-cloud">
                {l.label}
              </button>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("¡Hola! Quisiera información sobre las tutorías de Tutores Pro GT.")}
            target="_blank" rel="noreferrer"
            className="hidden items-center gap-2 rounded px-3 py-1.5 text-sm font-medium text-ink hover:bg-cloud sm:flex"
          >
            <Phone className="h-4 w-4 text-brand" /> {PHONE_DISPLAY}
          </a>
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            className="rounded p-2 hover:bg-cloud lg:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-surface lg:hidden">
          <div className="container-x flex flex-col py-3">
            {LINKS.map((l) =>
              l.route ? (
                <Link key={l.href} to={l.href} onClick={() => setOpen(false)} className="rounded px-3 py-3 font-medium hover:bg-cloud">{l.label}</Link>
              ) : (
                <button key={l.href} onClick={() => { setOpen(false); goTo(l.href); }} className="rounded px-3 py-3 text-left font-medium hover:bg-cloud">{l.label}</button>
              )
            )}
            <a href={whatsappLink("¡Hola! Quisiera información sobre las tutorías.")} className="flex items-center gap-2 rounded px-3 py-3 font-medium text-brand">
              <Phone className="h-4 w-4" /> WhatsApp {PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
