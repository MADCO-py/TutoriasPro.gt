import { PHONE_DISPLAY } from "./site";
import { UNI_DISCOUNT } from "@/lib/pricing";

// Preguntas frecuentes: se usan en la sección de Preguntas y en el asistente virtual.
// "keywords" ayuda al asistente a encontrar la respuesta cuando el papá escribe.
export type FaqCategory = "funciona" | "precios" | "clases" | "tutores";

export const FAQ_CATEGORIES: { value: FaqCategory; label: string; hint: string }[] = [
  { value: "funciona", label: "Cómo funciona",     hint: "Pasos para agendar" },
  { value: "precios",  label: "Precios y pagos",   hint: "Costos, combos y formas de pago" },
  { value: "clases",   label: "Horarios y clases", hint: "Cuándo y por dónde" },
  { value: "tutores",  label: "Nuestros tutores",  hint: "Quiénes son y qué enseñan" },
];

export interface FaqItem {
  q: string;
  a: string;
  cat: FaqCategory;
  keywords: string[];
  /** Botón que aparece debajo de la respuesta en el asistente: baja a esa sección */
  action?: { label: string; section: string };
}

export const FAQ: FaqItem[] = [
  {
    q: "¿Cómo funciona?",
    cat: "funciona",
    action: { label: "Hacer el test", section: "test" },
    a: "Muy sencillo: 1) Hace el test o busca un tutor con los filtros. 2) Entra a su perfil y elige día y hora. 3) Nos escribe por WhatsApp y nosotros coordinamos todo con el tutor. Usted no tiene que andar persiguiendo a nadie.",
    keywords: ["funciona", "como", "proceso", "pasos", "agendar", "reservar"],
  },
  {
    q: "¿Cuánto cuesta una tutoría?",
    cat: "precios",
    action: { label: "Abrir la calculadora", section: "precios" },
    a: "Cada tutor pone su precio recomendado. Va desde Q40 por 40 minutos hasta unos Q140 por 2 horas. En la calculadora de precios puede ver el total exacto antes de escribirnos.",
    keywords: ["cuesta", "precio", "cobran", "pisto", "costo", "vale", "cuanto", "tarifa", "quetzales"],
  },
  {
    q: "¿Hay descuento para universitarios?",
    cat: "precios",
    action: { label: "Ver el descuento", section: "universitarios" },
    a: `¡Sí! Si usted es estudiante universitario y lleva sus propias tutorías, tiene ${UNI_DISCOUNT * 100} % de descuento en todas sus clases, sin importar la universidad (USAC, Landívar, UVG, Marroquín, Galileo, Mariano Gálvez y las demás). Solo nos manda foto de su carné vigente por WhatsApp.`,
    keywords: ["universitario", "universidad", "carne", "carné", "estudiante", "usac", "galileo", "mariano", "descuento"],
  },
  {
    q: "¿Hay descuento por hermanos o amigos?",
    cat: "precios",
    action: { label: "Calcular combo", section: "precios" },
    a: "¡Claro que sí! Si se conectan dos o más estudiantes a la misma tutoría, cada estudiante extra paga solo el 50 %. Ideal para hermanos o cuates del mismo grado.",
    keywords: ["descuento", "hermano", "hermanos", "combo", "amigos", "cuates", "dos", "varios", "grupo"],
  },
  {
    q: "¿Las clases son en línea?",
    cat: "clases",
    a: "Sí, las tutorías son en línea por Zoom, Microsoft Teams o Discord, la que le quede más cómoda. Solo se necesita una compu o tablet con internet. Sin tráfico y desde la casa.",
    keywords: ["linea", "virtual", "presencial", "zoom", "teams", "discord", "plataforma", "app", "casa", "donde", "lugar"],
  },
  {
    q: "¿En qué horarios dan clases?",
    cat: "clases",
    action: { label: "Ver horarios de tutores", section: "tutores" },
    a: "Nuestros tutores dan clases por las tardes, de 2 PM a 6 PM, de lunes a sábado (según cada tutor). Así su patojo sale del cole, almuerza y se conecta.",
    keywords: ["horario", "hora", "horas", "tarde", "mañana", "noche", "dias", "cuando", "sabado"],
  },
  {
    q: "¿Quiénes son los tutores?",
    cat: "tutores",
    action: { label: "Ver tutores", section: "tutores" },
    a: "Son estudiantes universitarios destacados de la Universidad del Valle, la Landívar y la Francisco Marroquín. Antes de entrar, cada uno pasa una entrevista y una clase de prueba con nosotros.",
    keywords: ["tutores", "quienes", "estudiantes", "universidad", "uvg", "landivar", "marroquin", "ufm", "confianza", "seguro"],
  },
  {
    q: "¿Qué materias cubren?",
    cat: "tutores",
    action: { label: "Ver cursos", section: "precios" },
    a: "Matemática (desde básicos hasta Cálculo 3), Física (del colegio y de la U) y Química (del colegio, general y orgánica).",
    keywords: ["materias", "cursos", "matematica", "mate", "fisica", "quimica", "calculo", "algebra"],
  },
  {
    q: "¿Cómo se paga?",
    cat: "precios",
    a: "Al escribirnos por WhatsApp le explicamos las formas de pago. Se paga antes de la tutoría para que el horario quede apartado.",
    keywords: ["pago", "pagar", "transferencia", "deposito", "efectivo", "tarjeta"],
  },
  {
    q: "¿Y si a mi hijo no le gusta el tutor?",
    cat: "tutores",
    a: "Nos avisa y le buscamos otro tutor sin complicaciones. Queremos que su patojo esté a gusto y aprenda de verdad.",
    keywords: ["gusta", "cambiar", "otro", "no le", "satisfecho", "garantia"],
  },
  {
    q: "¿Cómo los contacto?",
    cat: "funciona",
    a: `Escríbanos por WhatsApp al ${PHONE_DISPLAY}. Le respondemos rapidito y coordinamos la tutoría.`,
    keywords: ["contacto", "telefono", "numero", "whatsapp", "llamar", "hablar", "persona"],
  },
];
