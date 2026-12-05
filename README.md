# Tutores Pro GT

Tutorías de Matemática, Física y Química en Guatemala, con estudiantes universitarios (UVG, URL, UFM).
Stack: React + TypeScript + Vite + Tailwind CSS + Framer Motion

---

## Instalación

```bash
npm install
npm run dev
```

---

## ¿Dónde edito qué?

| Qué | Archivo |
|---|---|
| Logo, número de WhatsApp, fotos del inicio, plataformas (Zoom/Teams/Discord) | `src/data/site.ts` |
| Tutores (precios, horarios, temas, datos curiosos) | `src/data/tutors.ts` |
| Materias, temas (área, subtemas, íconos, orden), duraciones, días | `src/data/subjects.ts` |
| Preguntas frecuentes y respuestas del asistente | `src/data/faq.ts` |
| Comentarios de los papás | `src/data/testimonials.ts` |
| Preguntas de la prueba gratis (11 por materia) | `src/data/exam.ts` |
| Descuento por estudiante extra (50 %) y duración recomendada | `src/lib/pricing.ts` |

### Agregar un tutor
1. Abra `src/data/tutors.ts` y copie un bloque del arreglo `TUTORS`.
2. Cambie nombre, `slug` (único, minúsculas y guiones), universidad, temas (ids de `subjects.ts`), días, horas (24 h: 14 = 2 PM) y precios por 40/60/90/120 minutos.
3. Guarde: aparece solo en el directorio, el test y la calculadora.

### Cambiar las fotos
Ponga sus fotos en `public/fotos/` y en `src/data/site.ts` cambie la URL por `"/fotos/su-foto.jpg"`.

---

## Despliegue en GitHub Pages

```bash
# 1. Instala gh-pages si no lo tienes
npm install --save-dev gh-pages

# 2. Asegúrate de que vite.config.ts tenga:
#    base: "/nombre-de-tu-repo/"

# 3. Despliega
npm run deploy
```

---

## Estructura del proyecto

```
src/
  assets/FotoTutores/   ← fotos de los mentores
  components/
    ui/                 ← Button, Card, Badge (estilo shadcn)
    Navbar.tsx
    Footer.tsx
    TutorCard.tsx
    Filters.tsx
    AvailabilityCalendar.tsx
  data/
    tutors.ts           ← AQUÍ se editan los mentores
    subjects.ts         ← materias disponibles para filtrar
  pages/
    Home.tsx
    TutorProfile.tsx
    BecomeMentor.tsx
  types/
    index.ts
  lib/
    utils.ts
```
