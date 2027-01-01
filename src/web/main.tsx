import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { cabecera } from "./cabeceras";
import { IDIOMA } from "./idioma";
import { claveDe, ruta } from "./rutas";
import { SITIO } from "./sitio";
import "./web.css";

// Los enlaces antiguos a los capítulos de la portada llevan ahora a su página
const antiguos: Record<string, string> = SITIO.enlacesAntiguos;
const clave = claveDe(window.location.pathname) || "inicio";
const antigua = antiguos[window.location.hash];
if (clave === "inicio" && antigua) {
  window.location.replace(ruta(antigua));
} else {
  document.documentElement.lang = IDIOMA;
  // Si el guion ha tardado y la página ya se había quedado quieta (scripts/cargador.mjs), vuelve a moverse
  document.documentElement.classList.remove("sin-guion");
  document.documentElement.dataset.vivo = "";
  document.getElementById("cabecera")?.setAttribute("data-abierto", "false");
  document.title = cabecera(clave).titulo;
  const contenedor = document.getElementById("web") as HTMLElement;
  const arbol = (
    <StrictMode>
      <App inicial={clave} />
    </StrictMode>
  );
  if (contenedor.firstElementChild) {
    hydrateRoot(contenedor, arbol);
  } else {
    createRoot(contenedor).render(arbol);
  }
}
