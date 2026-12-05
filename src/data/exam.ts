import type { Subject } from "@/types";

// ─────────────────────────────────────────────────────────────
// PRUEBA RÁPIDA — 11 preguntas por materia, de la más fácil a la más difícil.
// "answer" es la posición de la respuesta correcta (0 = la primera).
// "topic" es el id del tema en src/data/subjects.ts (sirve para recomendar tutor).
// Preguntas 1–4: básico · 5–8: intermedio · 9–11: avanzado
// ─────────────────────────────────────────────────────────────

export interface ExamQuestion {
  q: string;
  options: string[];
  answer: number;
  topic: string;
  explain: string;
}

export const EXAMS: Record<Subject, ExamQuestion[]> = {
  matematica: [
    { topic: "mate-basica", q: "¿Cuánto es 3/4 + 1/4?", options: ["4/8", "1", "3/16", "1/2"], answer: 1,
      explain: "Tienen el mismo denominador: 3/4 + 1/4 = 4/4 = 1." },
    { topic: "mate-basica", q: "¿Cuánto es el 20 % de 150?", options: ["15", "20", "30", "35"], answer: 2,
      explain: "20 % = 0.20, y 0.20 × 150 = 30." },
    { topic: "algebra", q: "Si 2x + 5 = 17, ¿cuánto vale x?", options: ["6", "11", "8.5", "5"], answer: 0,
      explain: "2x = 17 − 5 = 12, entonces x = 12 ÷ 2 = 6." },
    { topic: "algebra", q: "¿A qué es igual (x + 3)²?", options: ["x² + 9", "x² + 3x + 9", "2x + 6", "x² + 6x + 9"], answer: 3,
      explain: "Binomio al cuadrado: x² + 2·(3)·x + 3² = x² + 6x + 9." },
    { topic: "algebra", q: "Factorice x² − 5x + 6", options: ["(x + 2)(x + 3)", "(x − 2)(x − 3)", "(x − 1)(x − 6)", "(x + 1)(x − 6)"], answer: 1,
      explain: "Dos números que multiplicados den 6 y sumados den −5: −2 y −3." },
    { topic: "trigonometria", q: "¿Cuánto vale sen 30°?", options: ["√3/2", "1", "1/2", "√2/2"], answer: 2,
      explain: "Es un valor que conviene saberse: sen 30° = 1/2." },
    { topic: "precalculo", q: "¿Cuánto es log₂(8)?", options: ["3", "4", "6", "16"], answer: 0,
      explain: "¿A qué potencia hay que elevar 2 para obtener 8? 2³ = 8, entonces es 3." },
    { topic: "precalculo", q: "¿Cuál es el dominio de f(x) = √(x − 4)?", options: ["x > 4", "Todos los reales", "x ≥ 0", "x ≥ 4"], answer: 3,
      explain: "Lo de adentro de la raíz no puede ser negativo: x − 4 ≥ 0, o sea x ≥ 4." },
    { topic: "calculo-1", q: "¿Cuánto vale el límite de (x² − 4)/(x − 2) cuando x → 2?", options: ["0", "2", "4", "No existe"], answer: 2,
      explain: "Se factoriza: (x − 2)(x + 2)/(x − 2) = x + 2. Con x = 2 da 4." },
    { topic: "calculo-1", q: "¿Cuál es la derivada de x³ + 2x?", options: ["3x² + 2", "3x² + 2x", "x² + 2", "3x³ + 2"], answer: 0,
      explain: "Regla de la potencia: (x³)' = 3x² y (2x)' = 2." },
    { topic: "calculo-2", q: "¿Cuánto vale la integral de 2x desde 0 hasta 1?", options: ["2", "1/2", "0", "1"], answer: 3,
      explain: "La antiderivada de 2x es x². Evaluada: 1² − 0² = 1." },
  ],

  fisica: [
    { topic: "fisica-cole", q: "¿En qué unidad se mide la fuerza?", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1,
      explain: "La fuerza se mide en newtons (N). El joule es de energía y el watt de potencia." },
    { topic: "fisica-cole", q: "Un carro va a 60 km/h durante 2 horas. ¿Qué distancia recorre?", options: ["30 km", "62 km", "120 km", "240 km"], answer: 2,
      explain: "Distancia = velocidad × tiempo = 60 × 2 = 120 km." },
    { topic: "fisica-cole", q: "En el vacío (sin aire) se sueltan una piedra y una pluma. ¿Cuál cae primero?", options: ["La piedra", "La pluma", "Caen al mismo tiempo", "Ninguna cae"], answer: 2,
      explain: "Sin aire, todos los cuerpos caen con la misma aceleración (g)." },
    { topic: "fisica-cole", q: "Una masa de 2 kg acelera a 3 m/s². ¿Qué fuerza actúa sobre ella?", options: ["6 N", "1.5 N", "5 N", "9 N"], answer: 0,
      explain: "Segunda ley de Newton: F = m·a = 2 × 3 = 6 N." },
    { topic: "fisica-cole", q: "Un objeto parte del reposo con aceleración de 2 m/s². ¿Qué velocidad tiene a los 5 s?", options: ["2.5 m/s", "7 m/s", "25 m/s", "10 m/s"], answer: 3,
      explain: "v = v₀ + a·t = 0 + 2 × 5 = 10 m/s." },
    { topic: "fisica-1", q: "¿Cuál es la energía cinética de un objeto de 2 kg que va a 3 m/s?", options: ["3 J", "9 J", "6 J", "18 J"], answer: 1,
      explain: "Ec = ½·m·v² = ½ × 2 × 3² = 9 J." },
    { topic: "fisica-1", q: "Una pelota rueda de una mesa y cae (sin contar el aire). ¿Qué parte de su velocidad se mantiene constante?", options: ["La vertical", "Ninguna", "La horizontal", "Ambas"], answer: 2,
      explain: "La gravedad solo actúa hacia abajo, así que la velocidad horizontal no cambia." },
    { topic: "fisica-1", q: "Un carro de 1000 kg va a 20 m/s. ¿Cuál es su momento lineal?", options: ["50 kg·m/s", "1 020 kg·m/s", "20 000 kg·m/s", "200 000 kg·m/s"], answer: 2,
      explain: "p = m·v = 1000 × 20 = 20 000 kg·m/s." },
    { topic: "fisica-2", q: "¿Qué presión hace el agua a 10 m de profundidad? (ρ = 1000 kg/m³, g = 10 m/s², sin contar el aire)", options: ["1 000 Pa", "10 000 Pa", "1 000 000 Pa", "100 000 Pa"], answer: 3,
      explain: "P = ρ·g·h = 1000 × 10 × 10 = 100 000 Pa." },
    { topic: "fisica-2", q: "Por un tubo que se hace más angosto pasa agua. ¿Qué le pasa a la velocidad y a la presión?", options: ["La velocidad aumenta y la presión baja", "La velocidad baja y la presión sube", "Ambas aumentan", "No cambian"], answer: 0,
      explain: "Por continuidad el agua acelera, y por Bernoulli, donde va más rápido la presión es menor." },
    { topic: "fisica-3", q: "Dos resistencias de 6 Ω se conectan en paralelo. ¿Cuál es la resistencia total?", options: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"], answer: 2,
      explain: "En paralelo: 1/R = 1/6 + 1/6 = 2/6, entonces R = 3 Ω." },
  ],

  quimica: [
    { topic: "quimica-cole", q: "¿Cuál es la fórmula del agua?", options: ["HO₂", "H₂O", "H₂O₂", "OH"], answer: 1,
      explain: "Dos átomos de hidrógeno y uno de oxígeno: H₂O. (H₂O₂ es agua oxigenada.)" },
    { topic: "quimica-cole", q: "¿Cuál es el símbolo químico del sodio?", options: ["S", "So", "N", "Na"], answer: 3,
      explain: "Viene del latín natrium: Na. (S es azufre y N es nitrógeno.)" },
    { topic: "quimica-cole", q: "Una sustancia con pH 3 es…", options: ["Ácida", "Básica", "Neutra", "Depende del color"], answer: 0,
      explain: "pH menor que 7 es ácido, 7 es neutro y mayor que 7 es básico." },
    { topic: "quimica-cole", q: "¿Qué tipo de enlace tiene la sal de mesa (NaCl)?", options: ["Covalente", "Metálico", "Iónico", "Puente de hidrógeno"], answer: 2,
      explain: "Un metal (Na) le cede un electrón a un no metal (Cl): enlace iónico." },
    { topic: "quimica-cole", q: "Balancee: _H₂ + _O₂ → _H₂O", options: ["1, 1, 1", "2, 1, 2", "1, 2, 1", "2, 2, 2"], answer: 1,
      explain: "2H₂ + O₂ → 2H₂O: quedan 4 hidrógenos y 2 oxígenos de cada lado." },
    { topic: "quimica-1", q: "¿Cuál es la masa molar del CO₂? (C = 12, O = 16)", options: ["28 g/mol", "32 g/mol", "44 g/mol", "40 g/mol"], answer: 2,
      explain: "12 + 2 × 16 = 44 g/mol." },
    { topic: "quimica-1", q: "¿Cuántos moles hay en 36 g de agua? (masa molar 18 g/mol)", options: ["2", "0.5", "18", "648"], answer: 0,
      explain: "moles = masa ÷ masa molar = 36 ÷ 18 = 2." },
    { topic: "quimica-1", q: "Un gas a temperatura constante: si su presión se duplica, su volumen…", options: ["Se duplica", "No cambia", "Se cuadruplica", "Se reduce a la mitad"], answer: 3,
      explain: "Ley de Boyle: P·V es constante. Si P se duplica, V queda a la mitad." },
    { topic: "quimica-1", q: "Se disuelven 0.5 mol de soluto en 250 mL de solución. ¿Cuál es la molaridad?", options: ["0.125 M", "2 M", "0.5 M", "125 M"], answer: 1,
      explain: "M = moles ÷ litros = 0.5 ÷ 0.25 = 2 M." },
    { topic: "quimica-2", q: "Una solución tiene [H⁺] = 1 × 10⁻⁴ M. ¿Cuál es su pH?", options: ["−4", "10", "4", "0.0001"], answer: 2,
      explain: "pH = −log[H⁺] = −log(10⁻⁴) = 4." },
    { topic: "quimica-org", q: "¿Cómo se llama el compuesto CH₃–CH₂–OH?", options: ["Metanol", "Etano", "Ácido acético", "Etanol"], answer: 3,
      explain: "Dos carbonos (et-) y un grupo –OH (alcohol, terminación -ol): etanol." },
  ],
};

export const levelOf = (index: number) => (index < 4 ? "Básico" : index < 8 ? "Intermedio" : "Avanzado");

/** Resultado aproximado según los aciertos (de 11) */
export function examVerdict(score: number) {
  if (score <= 4) return {
    title: "Necesita reforzar las bases",
    text: "Hay temas básicos que todavía no están firmes. Una tutoría ahorita le puede cambiar el año.",
    tag: "Tutoría recomendada",
  };
  if (score <= 7) return {
    title: "Va bien, pero hay huecos",
    text: "Las bases están, pero los temas intermedios están flojos. Con unos repasos llega a los buenos punteos.",
    tag: "Repaso recomendado",
  };
  if (score <= 9) return {
    title: "¡Muy bien!",
    text: "Domina casi todo. Una tutoría puntual le ayudaría con los temas avanzados o antes de un parcial.",
    tag: "Tutoría opcional",
  };
  return {
    title: "¡Nivel pro! 🔥",
    text: "Por ahora no necesita tutoría en esta materia. Si se prepara para un examen de admisión u olimpiada, le podemos ayudar a llegar más lejos.",
    tag: "No necesita tutoría",
  };
}
