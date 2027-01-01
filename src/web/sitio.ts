import sitio from "../data/sitio.json";
import { IDIOMA } from "./idioma";

// Lo que es del sitio entero: nombre, correo, redes, apoyo y servicios de Plusa (src/data/sitio.json)
export const SITIO = sitio;
export const DOMINIO = sitio.url.replace(/^https?:\/\//, "");
export const CV = sitio.cv.replace("{idioma}", IDIOMA);
