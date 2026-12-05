// ─────────────────────────────────────────────────────────────
// CONFIGURACIÓN GENERAL DEL SITIO — edite aquí
// ─────────────────────────────────────────────────────────────

export const SITE_NAME = "Tutores Pro GT";

// LOGO: archivo en /public. Para cambiarlo, reemplace public/logo.webp (o ponga otro y escriba su ruta).
// Si lo deja vacío ("") se muestra el logo de texto TUTORES PRO [GT].
export const LOGO_SRC: string = "/logo.webp";

// Número de WhatsApp del coordinador (todas las solicitudes llegan aquí)
export const PHONE_DISPLAY  = "3968-8410";
export const WHATSAPP_NUMBER = "50239688410";

// Fotos del inicio. Son de muestra (Unsplash): reemplácelas por las suyas.
// Para usar fotos propias: póngalas en /public/fotos/ y escriba "/fotos/nombre.jpg"
const u = (id: string, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const HERO_SLIDES = [
  {
    image:    u("1522202176988-66273c2fd55f"),
    title:    "Que su patojo gane el año",
    subtitle: "Tutorías con estudiantes de la U que sí saben explicar",
  },
  {
    image:    u("1513258496099-48168024aec0"),
    title:    "Clases en línea, desde la casa",
    subtitle: "Por Zoom, Teams o Discord. Sin tráfico, solo ganas de aprender",
  },
  {
    image:    u("1596495578065-6e0763fa1178"),
    title:    "Buenos puntos, asegurados",
    subtitle: "Matemática, Física y Química con tutores de UVG, URL y UFM",
  },
];

export const GALLERY = [
  { image: u("1543269865-cbf427effbad", 1200), label: "Repaso para parciales" },
  { image: u("1531482615713-2afd69097998", 1200), label: "Tutorías en línea" },
  { image: u("1523240795612-9a054b0db644", 1200), label: "Grupos de estudio" },
  { image: u("1588072432836-e10032774350", 1200), label: "Desde básicos" },
];

// Mensaje del coordinador (sección "Hecho por estudiantes"). Ponga su nombre para que sea más personal.
export const COORDINATOR = {
  name: "", // EJEMPLO: "Marco López". Vacío = "El coordinador"
  role: "Coordinador · estudiante universitario",
  message:
    "Empecé Tutores Pro GT porque muchos papás me preguntaban por alguien de confianza para ayudarle a sus hijos. Conozco en persona a cada tutor, y si algo no sale bien, usted habla directo conmigo.",
};

// Plataformas para las clases en línea
export const PLATFORMS = ["Zoom", "Teams", "Discord"] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
