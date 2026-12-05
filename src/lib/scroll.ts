import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

// El sitio usa HashRouter (GitHub Pages), así que no podemos usar enlaces "#seccion".
// Este hook baja a una sección del inicio, navegando primero al inicio si hace falta.
export function useGoToSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id: string) => {
      if (pathname !== "/") {
        navigate("/", { state: { scrollTo: id } });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [navigate, pathname]
  );
}
