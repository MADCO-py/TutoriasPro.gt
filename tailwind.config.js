/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta Tutores Pro GT: blanco + naranja del logo
        // Los colores cambian solos entre modo claro y oscuro (ver src/index.css)
        brand: {
          DEFAULT: "#F77A10", // naranja del logo
          dark:    "rgb(var(--brand-dark) / <alpha-value>)",
          soft:    "rgb(var(--brand-soft) / <alpha-value>)",
        },
        surface:  "rgb(var(--surface) / <alpha-value>)", // fondo de página y tarjetas
        ink:      "rgb(var(--ink) / <alpha-value>)",     // texto principal
        muted:    "rgb(var(--muted) / <alpha-value>)",   // texto secundario
        line:     "rgb(var(--line) / <alpha-value>)",
        cloud:    "rgb(var(--cloud) / <alpha-value>)",   // fondo gris suave
        panel:    "rgb(var(--panel) / <alpha-value>)",   // paneles oscuros (texto blanco siempre)
        navy:     "#111D27", // azul del logo, fijo
        whatsapp: "#25D366",
      },
      // Esquinas estilo Tesla: suaves pero casi cuadradas
      borderRadius: {
        DEFAULT: "4px",
        md:  "4px",
        lg:  "4px",
        xl:  "6px",
        "2xl": "8px",
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
