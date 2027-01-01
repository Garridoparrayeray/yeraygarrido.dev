import paginas from "../data/paginas.json";
import { IDIOMA, raiz, type Idioma, type Texto } from "./idioma";
import { PROYECTOS, type Seo } from "./proyectos";

// Las páginas que no son de un proyecto (src/data/paginas.json). Cada una tiene su componente en paginas/index.ts.
export type Pagina = { clave: string; nombre: Texto; resumen?: Texto; foto?: string; menu?: boolean; seo?: Seo };
export const PAGINAS: Pagina[] = paginas;
export const SECCIONES = PAGINAS.filter((pagina) => pagina.resumen);
export const pagina = (clave: string) => PAGINAS.find((p) => p.clave === clave)!;

export const CLAVES = [...PAGINAS, ...PROYECTOS].map(({ clave }) => clave);

export const ruta = (clave: string, idioma: Idioma = IDIOMA) => {
  if (clave === "inicio") {
    return raiz(idioma);
  }
  return `${raiz(idioma)}${clave}/`;
};

// La página que corresponde a una dirección, o null si no es de esta web (papers, PDF, otros dominios…)
export const claveDe = (direccion: string) => CLAVES.find((clave) => ruta(clave) === direccion || ruta(clave) === `${direccion}/`) || null;
