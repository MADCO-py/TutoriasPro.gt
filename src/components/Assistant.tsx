import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  MessageSquare, ArrowUp, Minus, X, ThumbsUp, ThumbsDown, Copy, Check, ChevronRight,
  ListChecks, Wallet, CalendarClock, GraduationCap, ArrowLeft,
} from "lucide-react";
import { FAQ, FAQ_CATEGORIES, type FaqCategory, type FaqItem } from "@/data/faq";
import { PHONE_DISPLAY, whatsappLink } from "@/data/site";
import { useGoToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

// ─────────────────────────────────────────────────────────────
// Asistente "Profe" estilo Tesla Assist:
// una barra abajo al centro + un panel lateral a la derecha.
// Responde con las preguntas de src/data/faq.ts
// ─────────────────────────────────────────────────────────────

interface Msg {
  id: number;
  from: "bot" | "user";
  text: string;
  action?: FaqItem["action"];
  fallback?: boolean;
}

const CAT_ICONS: Record<FaqCategory, typeof Wallet> = {
  funciona: ListChecks,
  precios:  Wallet,
  clases:   CalendarClock,
  tutores:  GraduationCap,
};

// Ejemplos que van rotando en la barra de abajo
const EXAMPLES = ["¿Cuánto cuesta una hora?", "¿Hay descuento por hermanos?", "¿Dan clases por Discord?", "¿En qué horarios?"];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function findAnswer(text: string): FaqItem | null {
  const t = norm(text);
  // Coincidencia exacta con una pregunta
  const exact = FAQ.find((f) => norm(f.q) === t);
  if (exact) return exact;
  let best: { score: number; f: FaqItem | null } = { score: 0, f: null };
  for (const f of FAQ) {
    const score = f.keywords.filter((k) => t.includes(norm(k))).length;
    if (score > best.score) best = { score, f };
  }
  return best.f;
}

const GREETING: Msg = { id: 0, from: "bot", text: "¡Hola! Soy el Profe, el asistente de Tutores Pro GT 👋 ¿En qué le puedo ayudar hoy?" };

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [cat, setCat] = useState<FaqCategory | null>(null);
  const [showMenu, setShowMenu] = useState(true);
  const [example, setExample] = useState(0);
  const [votes, setVotes] = useState<Record<number, "up" | "down">>({});
  const [copied, setCopied] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const goTo = useGoToSection();
  const { pathname } = useLocation();
  const hideBarOnMobile = pathname.startsWith("/tutor/") || pathname.startsWith("/prueba");

  useEffect(() => {
    const t = setInterval(() => setExample((v) => (v + 1) % EXAMPLES.length), 3500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [msgs, typing, showMenu, cat]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const ask = (text: string) => {
    if (!text.trim() || typing) return;
    setOpen(true);
    setShowMenu(false);
    setCat(null);
    setMsgs((m) => [...m, { id: Date.now(), from: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const f = findAnswer(text);
      setMsgs((m) => [
        ...m,
        f
          ? { id: Date.now() + 1, from: "bot", text: f.a, action: f.action }
          : { id: Date.now() + 1, from: "bot", text: `Esa no me la sé todavía. Nuestro coordinador le responde por WhatsApp al ${PHONE_DISPLAY}.`, fallback: true },
      ]);
      setTyping(false);
    }, 700);
  };

  const reset = () => { setMsgs([GREETING]); setShowMenu(true); setCat(null); setVotes({}); setOpen(false); };

  const copy = async (m: Msg) => {
    try { await navigator.clipboard.writeText(m.text); setCopied(m.id); setTimeout(() => setCopied(null), 1500); } catch { /* sin permiso */ }
  };

  return (
    <>
      {/* ── Barra inferior (como "Ask a Question" de Tesla) ─────────── */}
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} transition={{ duration: 0.25 }}
            className={cn(
              "fixed inset-x-0 bottom-0 z-40 justify-center gap-3 border-t border-line bg-surface/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur",
              // En celular, el perfil y la prueba usan la parte de abajo para sus propios botones
              hideBarOnMobile ? "hidden lg:flex" : "flex"
            )}
          >
            <button
              onClick={() => { setOpen(true); setTimeout(() => inputRef.current?.focus(), 250); }}
              className="flex h-10 min-w-0 flex-1 items-center gap-3 rounded border border-line bg-surface px-4 text-sm hover:border-ink sm:max-w-[500px]"
            >
              <MessageSquare className="h-4 w-4 shrink-0 text-brand" />
              <span className="shrink-0 font-medium">Pregúntele al Profe</span>
              <span className="relative hidden h-5 flex-1 overflow-hidden text-left text-muted sm:block">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={example}
                    initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }}
                    className="absolute inset-0 truncate"
                  >
                    “{EXAMPLES[example]}”
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cloud"><ArrowUp className="h-3.5 w-3.5 text-muted" /></span>
            </button>
            <a
              href={whatsappLink("¡Hola! Quisiera agendar una tutoría con Tutores Pro GT.")}
              target="_blank" rel="noreferrer"
              className="flex h-10 shrink-0 items-center gap-2 rounded border border-line bg-surface px-4 text-sm font-medium hover:border-ink"
              aria-label="Agendar por WhatsApp"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-whatsapp" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>
              <span className="hidden sm:inline">Agendar por WhatsApp</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Panel lateral (como Tesla Assist) ──────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 top-14 z-50 flex flex-col border-line bg-surface shadow-2xl sm:inset-x-auto sm:bottom-3 sm:right-3 sm:top-[68px] sm:w-[420px] sm:rounded-md sm:border"
            role="dialog" aria-label="Profe, asistente virtual"
          >
            <header className="flex h-14 shrink-0 items-center justify-between px-4">
              <button onClick={() => setOpen(false)} className="rounded p-1.5 hover:bg-cloud" aria-label="Minimizar"><Minus className="h-4 w-4" /></button>
              <p className="flex items-center gap-2 text-sm font-semibold"><img src={import.meta.env.BASE_URL + "logo-icon.png"} alt="" className="h-6 w-auto dark:hidden" /><img src={import.meta.env.BASE_URL + "logo-icon-dark.png"} alt="" className="hidden h-6 w-auto dark:block" /> Profe · Asistente</p>
              <button onClick={reset} className="rounded p-1.5 hover:bg-cloud" aria-label="Cerrar y borrar conversación"><X className="h-4 w-4" /></button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 pb-4">
              <div className="space-y-5">
                {msgs.map((m) =>
                  m.from === "user" ? (
                    <div key={m.id} className="flex justify-end">
                      <p className="max-w-[85%] rounded-md bg-ink px-4 py-2.5 text-sm text-surface">{m.text}</p>
                    </div>
                  ) : (
                    <div key={m.id} className="max-w-[92%]">
                      <p className="rounded-md bg-cloud px-4 py-3 text-sm leading-relaxed">{m.text}</p>
                      {m.action && (
                        <button onClick={() => { setOpen(false); goTo(m.action!.section); }} className="mt-2 flex items-center gap-1 rounded border border-line px-3 py-1.5 text-xs font-semibold hover:border-ink">
                          {m.action.label} <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                      {m.fallback && (
                        <a href={whatsappLink("¡Hola! Tengo una pregunta sobre las tutorías.")} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 rounded bg-whatsapp px-3 py-1.5 text-xs font-semibold text-white">
                          Escribir por WhatsApp <ChevronRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {m.id !== 0 && (
                        <div className="mt-1.5 flex gap-1 text-muted">
                          <button onClick={() => setVotes((v) => ({ ...v, [m.id]: "up" }))} className={cn("rounded p-1 hover:bg-cloud", votes[m.id] === "up" && "text-brand")} aria-label="Me sirvió"><ThumbsUp className="h-3.5 w-3.5" /></button>
                          <button onClick={() => setVotes((v) => ({ ...v, [m.id]: "down" }))} className={cn("rounded p-1 hover:bg-cloud", votes[m.id] === "down" && "text-ink")} aria-label="No me sirvió"><ThumbsDown className="h-3.5 w-3.5" /></button>
                          <button onClick={() => copy(m)} className="rounded p-1 hover:bg-cloud" aria-label="Copiar respuesta">{copied === m.id ? <Check className="h-3.5 w-3.5 text-brand" /> : <Copy className="h-3.5 w-3.5" />}</button>
                          {votes[m.id] === "down" && (
                            <a href={whatsappLink("¡Hola! El asistente no resolvió mi duda: ")} target="_blank" rel="noreferrer" className="ml-1 self-center text-xs font-medium text-brand hover:underline">Hablar con una persona</a>
                          )}
                        </div>
                      )}
                    </div>
                  )
                )}

                {typing && (
                  <div className="flex w-16 gap-1 rounded-md bg-cloud px-4 py-3.5" aria-label="El Profe está escribiendo">
                    {[0, 1, 2].map((k) => (
                      <motion.span key={k} className="h-1.5 w-1.5 rounded-full bg-muted"
                        animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: k * 0.15 }} />
                    ))}
                  </div>
                )}

                {/* Menú de temas: primero categorías, luego sus preguntas */}
                {showMenu && !typing && (
                  <div>
                    {cat === null ? (
                      <>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">¿Sobre qué tiene dudas?</p>
                        <div className="grid grid-cols-2 gap-2">
                          {FAQ_CATEGORIES.map((c) => {
                            const Icon = CAT_ICONS[c.value];
                            return (
                              <button key={c.value} onClick={() => setCat(c.value)} className="rounded border border-line p-3 text-left transition-colors hover:border-brand">
                                <Icon className="h-5 w-5 text-brand" />
                                <span className="mt-2 block text-sm font-semibold">{c.label}</span>
                                <span className="block text-xs text-muted">{c.hint}</span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      <>
                        <button onClick={() => setCat(null)} className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted hover:text-ink">
                          <ArrowLeft className="h-3.5 w-3.5" /> {FAQ_CATEGORIES.find((c) => c.value === cat)?.label}
                        </button>
                        <ul className="divide-y divide-line rounded border border-line">
                          {FAQ.filter((f) => f.cat === cat).map((f) => (
                            <li key={f.q}>
                              <button onClick={() => ask(f.q)} className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left text-sm hover:bg-cloud">
                                {f.q} <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                )}
                {!showMenu && !typing && (
                  <button onClick={() => setShowMenu(true)} className="text-xs font-semibold text-brand hover:underline">Ver más preguntas</button>
                )}
              </div>
              <div ref={end} />
            </div>

            <footer className="shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <p className="mb-2 text-center text-[11px] text-muted">
                El Profe responde preguntas frecuentes. Para algo específico: WhatsApp {PHONE_DISPLAY}.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); ask(input); }} className="flex items-center gap-2 rounded border border-line px-3 focus-within:border-ink">
                <input
                  ref={inputRef}
                  value={input} onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregúntele al Profe lo que quiera"
                  className="h-11 flex-1 bg-transparent text-base focus:outline-none sm:text-sm"
                />
                <button type="submit" disabled={!input.trim()} className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white disabled:bg-cloud disabled:text-muted" aria-label="Enviar">
                  <ArrowUp className="h-4 w-4" />
                </button>
              </form>
            </footer>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
