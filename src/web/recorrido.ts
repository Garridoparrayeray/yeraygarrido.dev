import hitos from "../data/recorrido.json";
import { loc, type Texto } from "./idioma";
import { T } from "./textos";

// Lo hecho, lo de hoy y lo que viene, en orden (src/data/recorrido.json)
export type Hito = { estado?: string; cuando?: Texto; titulo: Texto; texto: Texto; pagina?: string; foto?: string; credito?: string };
export const HITOS = hitos as Hito[];
export const EN_MARCHA = HITOS.filter((hito) => hito.estado === "marcha");

export const claseHito = (hito: Hito) => {
  if (hito.estado === "hoy") {
    return "hoy";
  }
  if (hito.estado) {
    return "ira";
  }
  return "fue";
};

export const cuandoHito = (hito: Hito) => {
  if (hito.estado === "marcha") {
    return loc(hito.cuando) || T.recorrido.marcha;
  }
  if (hito.estado === "despues") {
    return T.recorrido.despues;
  }
  return loc(hito.cuando);
};

export const tituloHito = (hito: Hito) => {
  if (hito.estado === "hoy") {
    return T.recorrido.hoy;
  }
  return loc(hito.titulo);
};
