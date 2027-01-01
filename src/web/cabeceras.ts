import investigacion from "../data/investigacion.json";
import legal from "../data/legal.json";
import servicios from "../data/servicios.json";
import sobre from "../data/sobre.json";
import { loc, unir } from "./idioma";
import { APARICIONES } from "./medios";
import { PROYECTOS, proyecto } from "./proyectos";
import { EN_MARCHA } from "./recorrido";
import { pagina } from "./rutas";
import { SITIO } from "./sitio";
import { T } from "./textos";

// Título y descripción de cada página, para el navegador, los buscadores y al compartir
const DESCRIPCIONES: Record<string, () => string> = {
  proyectos: () => `${loc(pagina("proyectos").resumen)}: ${[...PROYECTOS.map((p) => p.nombre), ...EN_MARCHA.map((hito) => loc(hito.titulo))].join(", ")}.`,
  recorrido: () => `${T.recorrido.entrada} ${SITIO.nombre}, ${SITIO.lugar}.`,
  medios: () => T.medios.descripcion(unir([...new Set(APARICIONES.map((item) => item.medio))])),
  investigacion: () => `${T.investigacion.entrada} ${loc(investigacion.nota)}`,
  servicios: () => `${T.servicios.entrada} ${servicios.map(({ titulo }) => loc(titulo)).join(", ")}. ${SITIO.nombre}.`,
  "sobre-mi": () => sobre.parrafos.map((texto) => loc(texto)).join(" "),
  contacto: () => T.contacto.descripcion,
  legal: () => loc(legal.descripcion),
};

export const cabecera = (clave: string) => {
  const con = (nombre: string, descripcion: string, titulo = nombre) => ({ titulo: `${titulo} · ${SITIO.nombre}`, descripcion, nombre });
  if (clave === "inicio") {
    return { titulo: T.titulo, descripcion: T.descripcion, nombre: SITIO.nombre };
  }
  const p = proyecto(clave);
  if (p) {
    return con(p.nombre, `${loc(p.lema)} ${loc(p.que)}`, `${p.nombre}, ${loc(p.tipo).toLowerCase()}`);
  }
  return con(loc(pagina(clave).nombre), DESCRIPCIONES[clave]());
};
