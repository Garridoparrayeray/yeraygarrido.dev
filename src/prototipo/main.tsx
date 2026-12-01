import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Trayecto from "./Trayecto";
import { IDIOMA } from "./textos";
import "./trayecto.css";

document.documentElement.lang = IDIOMA;

const contenedor = document.getElementById("trayecto") as HTMLElement;
const arbol = (
  <StrictMode>
    <Trayecto />
  </StrictMode>
);
if (contenedor.firstElementChild) {
  hydrateRoot(contenedor, arbol);
} else {
  createRoot(contenedor).render(arbol);
}
