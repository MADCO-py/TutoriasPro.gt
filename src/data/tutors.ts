import type { Tutor } from "@/types";

// ─────────────────────────────────────────────────────────────
// TUTORES — para agregar uno, copie un bloque y cambie los datos.
// El "slug" debe ser único (solo minúsculas, números y guiones).
// Precios recomendados en quetzales (Q) por duración en minutos.
// ─────────────────────────────────────────────────────────────

export const TUTORS: Tutor[] = [
  {
    id: "1",
    slug: "miguel-carranza",
    name: "Miguel Carranza",
    university: "UVG",
    career: "Ingeniería Mecánica",
    year: "4.º año",
    gpa: 89, // EJEMPLO: poner el promedio real
    age: 21, // EJEMPLO
    from: "Mixco", // EJEMPLO
    why: "Cuando estaba en el cole, un cuate de la U me explicó física y todo me hizo clic. Quiero hacer lo mismo por otros patojos.", // EJEMPLO
    tagline: "Física y Mate sin miedo, con ejemplos de la vida real",
    bio: "Explico la física con cosas que el patojo ve todos los días: el bus frenando, la pelota de fut, el agua del chorro. Primero se entiende la idea, después la fórmula.",
    funFacts: [
      "Armó un carrito solar para un concurso de la U",
      "Resuelve el cubo Rubik en menos de un minuto",
      "Fan de los atardeceres en el lago de Atitlán",
    ],
    subjects: ["fisica", "matematica"],
    topics: ["fisica-cole", "fisica-1", "fisica-2", "algebra", "trigonometria", "precalculo", "calculo-1"],
    levels: ["diversificado", "universidad"],
    days: ["lun", "mar", "mie", "jue", "vie"],
    hours: [14, 15, 16, 17, 18],
    prices: { 40: 50, 60: 75, 90: 105, 120: 135 },
  },
  {
    id: "2",
    slug: "marcelo-ixquiak",
    name: "Marcelo Ixquiak",
    university: "UVG",
    career: "Licenciatura en Matemática Aplicada",
    year: "3.er año",
    gpa: 94, // EJEMPLO: poner el promedio real
    age: 20, // EJEMPLO
    from: "Quetzaltenango", // EJEMPLO
    why: "A mí me costó la mate al principio. Sé lo que se siente no entender, por eso explico con paciencia y sin regaños.", // EJEMPLO
    tagline: "Solo Mate, pero de pies a cabeza: desde básicos hasta Cálculo 3",
    bio: "Me dedico 100 % a matemática. Trabajo paso a pasito, con muchos ejercicios, hasta que el estudiante los saca solo. Ideal para parciales de Cálculo.",
    funFacts: [
      "Se sabe 50 decimales de π (y los recita si se lo piden)",
      "Ganó medalla en la Olimpiada Nacional de Matemática",
      "Toca marimba los fines de semana",
    ],
    subjects: ["matematica"],
    topics: ["mate-basica", "algebra", "trigonometria", "precalculo", "calculo-1", "calculo-2", "calculo-3", "algebra-lineal"],
    levels: ["basicos", "diversificado", "universidad"],
    days: ["lun", "mar", "jue", "vie", "sab"],
    hours: [14, 15, 16, 17],
    prices: { 40: 45, 60: 70, 90: 100, 120: 130 },
  },
  {
    id: "3",
    slug: "aldo",
    name: "Aldo",
    university: "UFM",
    career: "Ingeniería Química",
    year: "4.º año",
    gpa: 90, // EJEMPLO: poner el promedio real
    age: 22, // EJEMPLO
    from: "Antigua Guatemala", // EJEMPLO
    why: "Me encanta ver la cara de alguien cuando por fin entiende una reacción. Además, enseñar me ayuda a repasar para mis parciales.", // EJEMPLO
    tagline: "Química clarita: balanceo, estequiometría y orgánica",
    bio: "La química no es memorizar, es entender por qué reaccionan las cosas. Uso modelos, dibujos y trucos para que la tabla periódica deje de dar miedo.",
    funFacts: [
      "Hace su propio jabón artesanal en el laboratorio",
      "Fue auxiliar de Química General en la U",
      "Cocina un pepián que es la envidia de la familia",
    ],
    subjects: ["quimica"],
    topics: ["quimica-cole", "quimica-1", "quimica-2", "quimica-org"],
    levels: ["basicos", "diversificado", "universidad"],
    days: ["mar", "mie", "jue", "sab", "dom"],
    hours: [15, 16, 17, 18],
    prices: { 40: 50, 60: 75, 90: 110, 120: 140 },
  },
  {
    id: "4",
    slug: "luis-savedra",
    name: "Luis Savedra",
    university: "URL",
    career: "Ingeniería Industrial",
    year: "3.er año",
    gpa: 87, // EJEMPLO: poner el promedio real
    age: 20, // EJEMPLO
    from: "Villa Nueva", // EJEMPLO
    why: "Tengo hermanos en básicos y siempre les ayudo con tareas. Me di cuenta de que me gusta y se me da enseñar.", // EJEMPLO
    tagline: "Mate y Química para el cole: bases fuertes, buenas notas",
    bio: "Me enfoco en estudiantes de básicos y diversificado. Tengo mucha paciencia y armo guías de repaso para que estudien también por su cuenta.",
    funFacts: [
      "Corrió la media maratón de la Ciudad de Guatemala",
      "Tiene un canal donde explica ejercicios en 60 segundos",
      "Colecciona calculadoras científicas antiguas",
    ],
    subjects: ["matematica", "quimica"],
    topics: ["mate-basica", "algebra", "trigonometria", "estadistica", "quimica-cole", "quimica-1"],
    levels: ["basicos", "diversificado"],
    days: ["lun", "mie", "vie", "sab", "dom"],
    hours: [14, 15, 16, 17, 18],
    prices: { 40: 40, 60: 60, 90: 85, 120: 110 },
  },
];

export const tutorBySlug = (slug: string) => TUTORS.find((t) => t.slug === slug);
