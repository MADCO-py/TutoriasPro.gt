import type { Day, Duration, Subject, Tutor } from "@/types";
import { SUBJECTS, topicById } from "@/data/subjects";
import { TUTORS } from "@/data/tutors";

/** Descuento para cada estudiante adicional (0.5 = 50 %) */
export const EXTRA_STUDENT_DISCOUNT = 0.5;

/**
 * Descuento universitario (0.2 = 20 %). EJEMPLO: cámbielo aquí y se actualiza en todo el sitio.
 * Para cualquier estudiante universitario que lleve sus propias tutorías, sin importar la universidad.
 * Se confirma con foto del carné vigente por WhatsApp.
 */
export const UNI_DISCOUNT = 0.2;

/** Avisa a la calculadora que active el descuento universitario */
export const UNI_EVENT = "tp-uni-on";

/** Precio total: el primer estudiante paga completo, cada estudiante extra paga la mitad. */
export function sessionPrice(base: number, students: number) {
  if (students <= 1) return base;
  return base + (students - 1) * base * (1 - EXTRA_STUDENT_DISCOUNT);
}

/**
 * Duración recomendada: 1 hora.
 * El precio NO sube por escoger más temas de la misma materia: todos caben en la misma clase.
 */
export const RECOMMENDED_DURATION: Duration = 60;

export const q = (n: number) => `Q${Math.round(n).toLocaleString("es-GT")}`;

/** Precio más bajo del tutor (para mostrar "desde") */
export const priceFrom = (t: Tutor) => Math.min(...Object.values(t.prices));

export interface Assignment { subject: Subject; tutor: Tutor; topics: string[] }

/**
 * Arma las clases: UNA clase por materia (Matemática, Física, Química).
 * - Todos los temas de la misma materia van en la misma clase y cuestan lo mismo.
 * - Si escoge Matemática y Física, son dos clases (dos precios).
 * Para cada materia busca al tutor que dé todos los temas escogidos (si empatan, el más barato).
 * Solo si ningún tutor da todos, se reparte entre dos tutores de esa materia.
 */
export function planSessions(topicIds: string[], days: Day[] = []): Assignment[] {
  const plan: Assignment[] = [];
  const dayFit = (t: Tutor) => (days.length === 0 ? 1 : days.some((d) => t.days.includes(d)) ? 1 : 0);
  for (const { value: subject } of SUBJECTS) {
    let pending = topicIds.filter((id) => topicById(id)?.subject === subject);
    while (pending.length) {
      const best = TUTORS
        .filter((t) => t.subjects.includes(subject) && !plan.some((p) => p.subject === subject && p.tutor.id === t.id))
        .map((t) => ({ t, covers: pending.filter((id) => t.topics.includes(id)) }))
        .filter((x) => x.covers.length > 0)
        // Prioridad: cubre más temas → tiene los días que pidió el papá → más barato
        .sort((a, b) => b.covers.length - a.covers.length || dayFit(b.t) - dayFit(a.t) || a.t.prices[60] - b.t.prices[60])[0];
      if (!best) break;
      plan.push({ subject, tutor: best.t, topics: best.covers });
      pending = pending.filter((id) => !best.covers.includes(id));
    }
  }
  return plan;
}

/** Hora recomendada: 3 PM (ya almorzó y descansó un ratito) o la más cercana que tenga el tutor. */
export function recommendedHour(t: Tutor) {
  return [...t.hours].sort((a, b) => Math.abs(a - 15) - Math.abs(b - 15))[0];
}
