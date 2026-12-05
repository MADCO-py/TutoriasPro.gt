import type { Day } from "@/types";
import { daysLabel } from "@/data/subjects";
import { UNI_DISCOUNT } from "@/lib/pricing";

// ─────────────────────────────────────────────────────────────
// Solicitud de tutoría: lo que el papá escogió.
// Se arma un mensaje de WhatsApp ordenado para el coordinador.
// No se guarda en ningún servidor: solo viaja en el WhatsApp.
// ─────────────────────────────────────────────────────────────

export interface BookingClass {
  subject?: string;
  tutor: string;
  topics: string[];
  when?: string;      // "Lunes 3 PM"
  duration: string;   // "1 hora"
  price: number;
}

export interface BookingRequest {
  source: "Test" | "Calculadora" | "Perfil del tutor";
  classes: BookingClass[];
  students: number;
  days?: Day[];
  total: number;
  platform?: string;
  /** Pidió el descuento universitario */
  uni?: boolean;
}

// Opciones de "¿Cómo nos conoció?"
export const HEARD_FROM = ["Facebook", "Instagram", "TikTok", "Google", "Recomendación", "Otro"];

const fmt = (n: number) => `Q${Math.round(n).toLocaleString("es-GT")}`;

/** Código corto para identificar la solicitud (ej. TP-0512-483) */
export function requestCode() {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  return `TP-${dd}${mm}-${Math.floor(100 + Math.random() * 900)}`;
}

export function buildMessage(req: BookingRequest, heardFrom: string, code: string) {
  const L: string[] = [];
  L.push(`¡Hola! Quisiera agendar una tutoría 🙌`);
  L.push(`*Solicitud* · ${code}`);
  L.push("");

  L.push(req.classes.length > 1 ? `📚 *Clases (${req.classes.length}):*` : "📚 *Clase:*");
  req.classes.forEach((c, k) => {
    L.push(`${req.classes.length > 1 ? `${k + 1}. ` : "• "}${c.subject ? `${c.subject} con ` : ""}${c.tutor}`);
    if (c.topics.length) L.push(`   Temas: ${c.topics.join(", ")}`);
    L.push(`   ${[c.when, c.duration, fmt(c.price)].filter(Boolean).join(" · ")}`);
  });
  L.push("");

  if (req.days) L.push(`📅 *Días que le quedan:* ${daysLabel(req.days)}`);
  L.push(`👥 *Estudiantes:* ${req.students}${req.students > 1 ? " (combo 50 % al segundo)" : ""}`);
  if (req.uni) L.push(`🎓 *Descuento universitario:* ${UNI_DISCOUNT * 100} % (ya incluido en el total)`);
  if (req.platform) L.push(`💻 *Plataforma:* ${req.platform}`);
  L.push(`💰 *Total estimado:* ${fmt(req.total)}`);
  if (heardFrom) L.push(`📣 *Nos conoció por:* ${heardFrom}`);
  L.push("");

  // Espacios para que el papá complete en el mismo WhatsApp (sin formularios)
  L.push("✍️ *Mis datos:*");
  L.push("Mi nombre: ");
  if (req.uni) {
    L.push("Universidad y carrera: ");
    L.push("(Le mando foto de mi carné vigente 🪪)");
  } else {
    L.push("Nombre y grado del estudiante: ");
  }
  L.push("Lo necesita para (parcial, tarea, examen…): ");
  L.push("");
  L.push(`_Enviado desde: ${req.source}_`);
  return L.join("\n");
}

// Recordar "cómo nos conoció" en este dispositivo
const KEY = "ng-heard-from";
export const loadHeardFrom = () => { try { return localStorage.getItem(KEY) ?? ""; } catch { return ""; } };
export const saveHeardFrom = (v: string) => { try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch { /* modo privado */ } };
