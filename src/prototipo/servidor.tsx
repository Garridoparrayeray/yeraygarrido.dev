import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import Trayecto from "./Trayecto";
import Caso from "./casos/Caso";
import Proyectos from "./casos/Proyectos";
import Legal from "./casos/Legal";
import { C, type ClaveCaso } from "./casos/casos";
import { T } from "./textos";

const CASOS: ClaveCaso[] = ["plusa", "bideplus", "gasolinera-plus", "galdutakoak", "ygarchive"];

export const render = (pagina: string) => {
  let arbol: ReactNode = <Trayecto />;
  if (pagina === "proyectos") {
    arbol = <Proyectos />;
  }
  if (pagina === "legal") {
    arbol = <Legal />;
  }
  const caso = CASOS.find((clave) => clave === pagina);
  if (caso) {
    arbol = <Caso clave={caso} />;
  }
  return renderToString(<StrictMode>{arbol}</StrictMode>);
};

export const cabecera = (pagina: string) => {
  const datos: Record<string, { titulo: string; descripcion: string }> = {
    inicio: { titulo: `Yeray Garrido · ${T.portada.antetitulo}`, descripcion: T.descripcion },
    plusa: { titulo: `${C.plusa.tituloPagina} · Yeray Garrido`, descripcion: C.plusa.descripcion },
    bideplus: { titulo: `${C.bideplus.tituloPagina} · Yeray Garrido`, descripcion: C.bideplus.descripcion },
    "gasolinera-plus": { titulo: `${C.gasolinera.tituloPagina} · Yeray Garrido`, descripcion: C.gasolinera.descripcion },
    galdutakoak: { titulo: `${C.galdutakoak.tituloPagina} · Yeray Garrido`, descripcion: C.galdutakoak.descripcion },
    ygarchive: { titulo: `${C.ygarchive.tituloPagina} · Yeray Garrido`, descripcion: C.ygarchive.descripcion },
    proyectos: { titulo: `${C.proyectos.titulo} · Yeray Garrido`, descripcion: C.proyectos.descripcion },
    legal: { titulo: `${C.legal.titulo} · Yeray Garrido`, descripcion: C.legal.descripcion },
  };
  return datos[pagina];
};
