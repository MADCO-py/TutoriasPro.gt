import { useEffect, useState } from "react";

// ─────────────────────────────────────────────────────────────
// Modo claro / oscuro. Se guarda en este dispositivo.
// Si la persona nunca escogió, se usa lo que tenga su teléfono o compu.
// (index.html aplica el tema antes de cargar para que no parpadee)
// ─────────────────────────────────────────────────────────────

export type Theme = "light" | "dark";
const KEY = "tp-theme";
const EVENT = "tp-theme";

const current = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

export function applyTheme(t: Theme) {
  document.documentElement.classList.toggle("dark", t === "dark");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0B1117" : "#ffffff");
  try { localStorage.setItem(KEY, t); } catch { /* modo privado */ }
  window.dispatchEvent(new Event(EVENT));
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(current);
  useEffect(() => {
    const sync = () => setTheme(current());
    window.addEventListener(EVENT, sync);
    // Si no ha escogido, seguir al sistema cuando cambie
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystem = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(KEY); } catch { /* */ }
      if (!saved) { document.documentElement.classList.toggle("dark", e.matches); sync(); }
    };
    mq.addEventListener("change", onSystem);
    return () => { window.removeEventListener(EVENT, sync); mq.removeEventListener("change", onSystem); };
  }, []);
  return { theme, toggle: () => applyTheme(theme === "dark" ? "light" : "dark") };
}
