import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Portada from "./Portada";
import { IDIOMA } from "../textos";
import "./portada.css";

document.documentElement.lang = IDIOMA;

const contenedor = document.getElementById("portada") as HTMLElement;
const arbol = (
  <StrictMode>
    <Portada />
  </StrictMode>
);
if (contenedor.firstElementChild) {
  hydrateRoot(contenedor, arbol);
} else {
  createRoot(contenedor).render(arbol);
}
