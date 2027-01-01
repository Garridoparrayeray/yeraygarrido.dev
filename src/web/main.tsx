import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import { cabecera } from "./cabeceras";
import { IDIOMA, claveDe, ruta, type Clave } from "./rutas";
import "./web.css";

// Los enlaces antiguos a los capítulos de la portada llevan ahora a su página
const ANCLAS: Record<string, Clave> = {
  "#parada-1": "recorrido",
  "#parada-2": "recorrido",
  "#parada-3": "galdutakoak",
  "#parada-4": "recorrido",
  "#parada-5": "bideplus",
  "#gasolinera": "gasolinera-plus",
  "#parada-6": "plusa",
  "#parada-7": "investigacion",
  "#medios": "medios",
  "#parada-8": "servicios",
  "#contacto": "contacto",
};

const clave = claveDe(window.location.pathname) || "inicio";
const antigua = ANCLAS[window.location.hash];
if (clave === "inicio" && antigua) {
  window.location.replace(ruta(antigua));
} else {
  document.documentElement.lang = IDIOMA;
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
