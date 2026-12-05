import {
  Atom, Sigma, FlaskConical, Plus, Divide, Percent, Variable, Radical, Calculator, Triangle, Ruler, Compass,
  SquareFunction, Spline, TrendingUp, BarChart3, PieChart, Dice5, Infinity, Activity, Shapes, Grid3x3, Move3d,
  Axis3d, Cuboid, Orbit, Car, Gauge, Weight, Rocket, Droplets, Thermometer, Waves, Zap, Magnet, Battery,
  TestTube, Flame, Scale, Beaker, FlaskRound, Hourglass, Hexagon, Dna, Leaf,
} from "lucide-react";
import type { Subject, Level, Topic, Day, Duration, TimeOfDay, University } from "@/types";

// EDITAR AQUÍ para agregar/quitar materias
export const SUBJECTS: { value: Subject; label: string; icon: typeof Atom }[] = [
  { value: "matematica", label: "Matemática", icon: Sigma },
  { value: "fisica",     label: "Física",     icon: Atom },
  { value: "quimica",    label: "Química",    icon: FlaskConical },
];

export const LEVELS: { value: Level; label: string }[] = [
  { value: "basicos",       label: "Básicos" },
  { value: "diversificado", label: "Diversificado" },
  { value: "universidad",   label: "Universidad" },
];

export const UNIVERSITIES: { value: University; label: string }[] = [
  { value: "UVG", label: "Universidad del Valle" },
  { value: "URL", label: "Universidad Rafael Landívar" },
  { value: "UFM", label: "Universidad Francisco Marroquín" },
];

// EDITAR AQUÍ los temas. El orden importa: van de lo más básico a lo más avanzado
// (así aparecen en la calculadora, el test y los perfiles).
export const TOPICS: Topic[] = [
  // ── Matemática ──
  { id: "mate-basica", subject: "matematica", level: "basicos", label: "Matemática de básicos", area: "Las bases",
    icons: [Plus, Divide, Percent], subtopics: ["Operaciones", "Fracciones", "Porcentajes", "Potencias y raíces"] },
  { id: "algebra", subject: "matematica", level: "diversificado", label: "Álgebra", area: "Letras y ecuaciones",
    icons: [Variable, Radical, Calculator], subtopics: ["Productos notables", "Factorización", "Ecuaciones", "Sistemas de ecuaciones"] },
  { id: "trigonometria", subject: "matematica", level: "diversificado", label: "Trigonometría", area: "Triángulos y ángulos",
    icons: [Triangle, Ruler, Compass], subtopics: ["Razones trigonométricas", "Identidades", "Ley de senos y cosenos"] },
  { id: "precalculo", subject: "matematica", level: "universidad", label: "Precálculo", area: "Funciones y gráficas",
    icons: [SquareFunction, Spline, TrendingUp], subtopics: ["Funciones", "Logaritmos y exponenciales", "Gráficas", "Desigualdades"] },
  { id: "estadistica", subject: "matematica", level: "universidad", label: "Estadística", area: "Datos y probabilidad",
    icons: [BarChart3, PieChart, Dice5], subtopics: ["Media, moda y mediana", "Probabilidad", "Distribuciones", "Gráficas de datos"] },
  { id: "calculo-1", subject: "matematica", level: "universidad", label: "Cálculo 1", area: "Límites y derivadas",
    icons: [Infinity, TrendingUp, Activity], subtopics: ["Límites", "Derivadas", "Regla de la cadena", "Máximos y mínimos"] },
  { id: "calculo-2", subject: "matematica", level: "universidad", label: "Cálculo 2", area: "Integrales",
    icons: [Sigma, Spline, Shapes], subtopics: ["Integrales", "Técnicas de integración", "Áreas y volúmenes", "Series"] },
  { id: "algebra-lineal", subject: "matematica", level: "universidad", label: "Álgebra lineal", area: "Matrices y vectores",
    icons: [Grid3x3, Move3d, Variable], subtopics: ["Matrices", "Determinantes", "Espacios vectoriales", "Valores propios"] },
  { id: "calculo-3", subject: "matematica", level: "universidad", label: "Cálculo 3", area: "Varias variables y 3D",
    icons: [Axis3d, Cuboid, Orbit], subtopics: ["Derivadas parciales", "Integrales dobles y triples", "Vectores en 3D", "Gradiente"] },

  // ── Física ──
  { id: "fisica-cole", subject: "fisica", level: "diversificado", label: "Física del colegio", area: "Movimiento y fuerzas",
    icons: [Car, Gauge, Weight], subtopics: ["Unidades y vectores", "MRU y MRUA", "Caída libre", "Leyes de Newton"] },
  { id: "fisica-1", subject: "fisica", level: "universidad", label: "Física 1", area: "Mecánica",
    icons: [Rocket, Weight, Orbit], subtopics: ["Cinemática", "Diagramas de cuerpo libre", "Trabajo y energía", "Momento y choques"] },
  { id: "fisica-2", subject: "fisica", level: "universidad", label: "Física 2", area: "Fluidos y calor",
    icons: [Droplets, Thermometer, Waves], subtopics: ["Hidrostática", "Bernoulli", "Ondas", "Termodinámica"] },
  { id: "fisica-3", subject: "fisica", level: "universidad", label: "Física 3", area: "Electricidad y magnetismo",
    icons: [Zap, Magnet, Battery], subtopics: ["Ley de Coulomb", "Campo eléctrico", "Circuitos", "Magnetismo"] },

  // ── Química ──
  { id: "quimica-cole", subject: "quimica", level: "diversificado", label: "Química del colegio", area: "La materia",
    icons: [Atom, TestTube, Flame], subtopics: ["Tabla periódica", "Nomenclatura", "Enlaces", "Balanceo de ecuaciones"] },
  { id: "quimica-1", subject: "quimica", level: "universidad", label: "Química general 1", area: "Estequiometría",
    icons: [Scale, FlaskConical, Beaker], subtopics: ["Mol y masa molar", "Estequiometría", "Gases", "Soluciones"] },
  { id: "quimica-2", subject: "quimica", level: "universidad", label: "Química general 2", area: "Reacciones y equilibrio",
    icons: [FlaskRound, Hourglass, Thermometer], subtopics: ["Cinética", "Equilibrio químico", "Ácidos y bases", "Termoquímica"] },
  { id: "quimica-org", subject: "quimica", level: "universidad", label: "Química orgánica", area: "Química del carbono",
    icons: [Hexagon, Dna, Leaf], subtopics: ["Hidrocarburos", "Grupos funcionales", "Isómeros", "Reacciones orgánicas"] },
];

export const topicById = (id: string) => TOPICS.find((t) => t.id === id);

export const DAYS: { value: Day; label: string; short: string }[] = [
  { value: "lun", label: "Lunes",     short: "Lun" },
  { value: "mar", label: "Martes",    short: "Mar" },
  { value: "mie", label: "Miércoles", short: "Mié" },
  { value: "jue", label: "Jueves",    short: "Jue" },
  { value: "vie", label: "Viernes",   short: "Vie" },
  { value: "sab", label: "Sábado",    short: "Sáb" },
  { value: "dom", label: "Domingo",   short: "Dom" },
];

export const WEEKDAYS: Day[] = ["lun", "mar", "mie", "jue", "vie"];
export const WEEKEND:  Day[] = ["sab", "dom"];

/** Texto amigable para una lista de días: "Cualquier día", "Entre semana", "Solo sábado"… */
export function daysLabel(days: Day[]) {
  if (days.length === 0 || days.length === 7) return "Cualquier día";
  const same = (a: Day[]) => a.length === days.length && a.every((d) => days.includes(d));
  if (same(WEEKDAYS)) return "Entre semana (lunes a viernes)";
  if (same(WEEKEND)) return "Fin de semana";
  const names = DAYS.filter((d) => days.includes(d.value)).map((d) => d.label.toLowerCase());
  if (names.length === 1) return `Solo ${names[0]}`;
  return names.slice(0, -1).join(", ") + " y " + names[names.length - 1];
}

export const TIMES_OF_DAY: { value: TimeOfDay; label: string; range: string; hours: number[] }[] = [
  { value: "manana",   label: "Mañana",   range: "7 AM – 11 AM", hours: [7, 8, 9, 10, 11] },
  { value: "mediodia", label: "Mediodía", range: "12 PM – 1 PM", hours: [12, 13] },
  { value: "tarde",    label: "Tarde",    range: "2 PM – 6 PM",  hours: [14, 15, 16, 17, 18] },
  { value: "noche",    label: "Noche",    range: "7 PM – 9 PM",  hours: [19, 20, 21] },
];

export const DURATIONS: { value: Duration; label: string; hint: string }[] = [
  { value: 40,  label: "40 min",    hint: "Una duda puntual" },
  { value: 60,  label: "1 hora",    hint: "Un tema completo" },
  { value: 90,  label: "1 h 30 min", hint: "Repaso de parcial" },
  { value: 120, label: "2 horas",   hint: "Varios temas o examen final" },
];

export const formatHour = (h: number) => {
  const suffix = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh} ${suffix}`;
};
