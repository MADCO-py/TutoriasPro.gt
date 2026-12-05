/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta Notas de Genio GT: blanco + naranja tipo Flipper Zero
        brand: {
          DEFAULT: "#FF8200",
          dark:    "#E06F00",
          soft:    "#FFF3E6",
        },
        ink:      "#171A20", // texto principal (casi negro)
        muted:    "#5C5E62", // texto secundario
        line:     "#E5E5E5",
        cloud:    "#F4F4F4", // fondo de tarjetas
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
