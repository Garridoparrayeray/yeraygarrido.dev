import { StrictMode, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import Trayecto from "./Trayecto";
import Portada from "./portada/Portada";
import { P } from "./portada/textos";
import Caso from "./casos/Caso";
import Proyectos from "./casos/Proyectos";
import Medios from "./casos/Medios";
import Legal from "./casos/Legal";
import { C, type ClaveCaso } from "./casos/casos";
import { T } from "./textos";

const CASOS: ClaveCaso[] = ["plusa", "bideplus", "gasolinera-plus", "galdutakoak", "ygarchive"];

export const render = (pagina: string) => {
  let arbol: ReactNode = <Portada />;
  if (pagina === "trayecto") {
    arbol = <Trayecto />;
  }
  if (pagina === "proyectos") {
    arbol = <Proyectos />;
  }
  if (pagina === "medios") {
    arbol = <Medios />;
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
  const datos: Record<string, { titulo: string; descripcion: string; nombre: string }> = {
    inicio: { titulo: `Yeray Garrido · ${P.antetitulo}`, descripcion: T.descripcion, nombre: "Yeray Garrido" },
    trayecto: { titulo: `${P.trayecto.titulo} · Yeray Garrido`, descripcion: P.trayecto.descripcion, nombre: P.trayecto.titulo },
    plusa: { titulo: `${C.plusa.tituloPagina} · Yeray Garrido`, descripcion: C.plusa.descripcion, nombre: C.plusa.titulo },
    bideplus: { titulo: `${C.bideplus.tituloPagina} · Yeray Garrido`, descripcion: C.bideplus.descripcion, nombre: C.bideplus.titulo },
    "gasolinera-plus": { titulo: `${C.gasolinera.tituloPagina} · Yeray Garrido`, descripcion: C.gasolinera.descripcion, nombre: C.gasolinera.titulo },
    galdutakoak: { titulo: `${C.galdutakoak.tituloPagina} · Yeray Garrido`, descripcion: C.galdutakoak.descripcion, nombre: C.galdutakoak.titulo },
    ygarchive: { titulo: `${C.ygarchive.tituloPagina} · Yeray Garrido`, descripcion: C.ygarchive.descripcion, nombre: C.ygarchive.titulo },
    proyectos: { titulo: `${C.proyectos.titulo} · Yeray Garrido`, descripcion: C.proyectos.descripcion, nombre: C.proyectos.titulo },
    medios: { titulo: `${C.medios.titulo} · Yeray Garrido`, descripcion: C.medios.descripcion, nombre: C.medios.titulo },
    legal: { titulo: `${C.legal.titulo} · Yeray Garrido`, descripcion: C.legal.descripcion, nombre: C.legal.titulo },
  };
  return datos[pagina];
};
