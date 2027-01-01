import legal from "../data/legal.json";
import { loc, unir } from "./idioma";
import { APARICIONES } from "./medios";
import { PROYECTOS, proyecto } from "./proyectos";
import { pagina } from "./rutas";
import { SITIO } from "./sitio";
import { T } from "./textos";

// Título y descripción de cada página, para el navegador, los buscadores y al compartir.
// Salen de «seo» en su archivo de src/data; donde no lo hay, se montan con lo que enseña la página.
const DESCRIPCIONES: Record<string, () => string> = {
  proyectos: () => `${loc(pagina("proyectos").resumen)}: ${PROYECTOS.map((p) => p.nombre).join(", ")}.`,
  medios: () => T.medios.descripcion(unir([...new Set(APARICIONES.map((item) => item.medio))])),
  contacto: () => T.contacto.descripcion,
  legal: () => loc(legal.descripcion),
};

export const cabecera = (clave: string) => {
  if (clave === "inicio") {
    return { titulo: T.titulo, descripcion: T.descripcion, nombre: SITIO.nombre };
  }
  const de = proyecto(clave) || pagina(clave);
  const nombre = loc(de.nombre);
  let titulo = loc(de.seo?.titulo) || nombre;
  // El nombre va siempre, pero no dos veces
  if (!titulo.includes(SITIO.nombre)) {
    titulo = `${titulo} · ${SITIO.nombre}`;
  }
  return { titulo, descripcion: loc(de.seo?.descripcion) || DESCRIPCIONES[clave](), nombre };
};
