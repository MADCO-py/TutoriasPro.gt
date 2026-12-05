export type Subject = "matematica" | "fisica" | "quimica";
export type Level   = "basicos" | "diversificado" | "universidad";
export type Day     = "lun" | "mar" | "mie" | "jue" | "vie" | "sab" | "dom";
export type University = "UVG" | "URL" | "UFM";
/** Duración de la tutoría en minutos */
export type Duration = 40 | 60 | 90 | 120;
export type TimeOfDay = "manana" | "mediodia" | "tarde" | "noche";

import type { LucideIcon } from "lucide-react";

export interface Topic {
  id:        string;
  subject:   Subject;
  label:     string;
  /** Área o apodo del curso, p. ej. "Mecánica" para Física 1 */
  area:      string;
  level:     Level;
  /** Íconos pequeñitos que representan el tema */
  icons:     LucideIcon[];
  /** Lo que se ve en ese curso */
  subtopics: string[];
}

export interface Tutor {
  id:         string;
  slug:       string;
  name:       string;
  university: University;
  career:     string;
  year:       string;
  /** Edad: ayuda a que los papás vean que son jóvenes reales */
  age:        number;
  /** De dónde es (municipio o departamento) */
  from:       string;
  /** En primera persona: por qué da tutorías */
  why:        string;
  /** Promedio de notas en la U (sobre 100) */
  gpa:        number;
  tagline:    string;
  bio:        string;
  /** Datos curiosos que se muestran en la tarjeta y el perfil */
  funFacts:   string[];
  subjects:   Subject[];
  /** ids de temas de src/data/subjects.ts */
  topics:     string[];
  levels:     Level[];
  days:       Day[];
  /** Horas de inicio disponibles en formato 24h (14 = 2 PM) */
  hours:      number[];
  /** Precio recomendado en quetzales por duración */
  prices:     Record<Duration, number>;
}
