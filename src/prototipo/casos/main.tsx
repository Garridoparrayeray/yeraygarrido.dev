import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import Caso from "./Caso";
import Proyectos from "./Proyectos";
import Medios from "./Medios";
import Etb from "./Etb";
import Legal from "./Legal";
import { IDIOMA } from "../textos";
import { C, claveDeRuta, esRutaEtb, esRutaLegal, esRutaMedios, esRutaProyectos } from "./casos";
import "../trayecto.css";
import "./caso.css";

const ruta = window.location.pathname;
const clave = claveDeRuta(ruta);
const DATOS = { plusa: C.plusa, bideplus: C.bideplus, "gasolinera-plus": C.gasolinera, galdutakoak: C.galdutakoak, ygarchive: C.ygarchive }[clave];
let titulo = DATOS.tituloPagina;
let resumen = DATOS.descripcion;
let pagina = <Caso clave={clave} />;
if (esRutaProyectos(ruta)) {
  titulo = C.proyectos.titulo;
  resumen = C.proyectos.descripcion;
  pagina = <Proyectos />;
}
if (esRutaMedios(ruta)) {
  titulo = C.medios.titulo;
  resumen = C.medios.descripcion;
  pagina = <Medios />;
}
if (esRutaEtb(ruta)) {
  titulo = C.etb.titulo;
  resumen = C.etb.descripcion;
  pagina = <Etb />;
}
if (esRutaLegal(ruta)) {
  titulo = C.legal.titulo;
  resumen = C.legal.descripcion;
  pagina = <Legal />;
}

document.documentElement.lang = IDIOMA;
document.title = `${titulo} · Yeray Garrido`;
const descripcion = document.querySelector('meta[name="description"]');
if (descripcion) {
  descripcion.setAttribute("content", resumen);
}

const contenedor = document.getElementById("caso") as HTMLElement;
const arbol = <StrictMode>{pagina}</StrictMode>;
if (contenedor.firstElementChild) {
  hydrateRoot(contenedor, arbol);
} else {
  createRoot(contenedor).render(arbol);
}
