import familia from "../data/familia.json";
import type { Texto } from "./idioma";

// Cada proyecto es un archivo de src/data/proyectos. Su nombre es la dirección de la página: bideplus.json → /bideplus/.
// Añadir o quitar un proyecto es añadir o quitar su archivo; lo demás (listas, menús, mapa del sitio) se entera solo.
// Título (hasta 60 letras) y descripción (hasta 160) en los buscadores
export type Seo = { titulo: Texto; descripcion?: Texto };
type Paso = { titulo: Texto; texto: Texto };
type Datos = {
  orden: number;
  grupo: "propio" | "cliente";
  nombre: string;
  ano: string;
  tipo: Texto;
  lema: Texto;
  que: Texto;
  enlaces: { tipo: "abrir" | "visitar" | "codigo" | "play"; destino: string }[];
  foto: string; // la pequeña de las listas
  punto?: string; // color del punto del logo en su página
  fondo?: string; // color de la banda de las pantallas
  luz?: string; // color de su pieza sobre ese fondo, si no se ve con el suyo
  moviles?: string[]; // pantallas de móvil que se pasan con el dedo
  web?: string; // captura de una web, en vez de móviles
  movil?: string; // el móvil que va junto a esa captura
  app?: { id: string; visitors: number; visits: number }; // su contador en Plusa y las últimas cifras conocidas
  familia?: boolean; // enseña el logo que gira y suma las cifras de todas las apps
  portada?: { foto: string; alt: Texto; movil: string; cifra: number }; // con esto sale destacado en la portada
  directo?: { parada: number; linea: string; titulo: Texto; nada: Texto }; // próximo autobús, en vivo
  cifras?: { valor: Texto; texto: Texto; corto?: Texto }[];
  hace?: (Paso & { pantalla: string })[];
  nace: Paso[];
  hecha?: Paso[]; // cómo está hecha
  donde?: Texto; // dónde se puede usar: con esto, la página termina invitando a probarla
  mas?: string[];
  masAlt?: Texto;
  seo: Seo;
  schema: Record<string, unknown>; // qué es, para buscadores (scripts/esquema.mjs)
};
export type Proyecto = Datos & { clave: string };

const archivos = import.meta.glob<Datos>("../data/proyectos/*.json", { eager: true, import: "default" });
export const PROYECTOS: Proyecto[] = Object.entries(archivos)
  .map(([archivo, datos]) => ({ ...datos, clave: archivo.replace(/^.*\/|\.json$/g, "") }))
  .sort((a, b) => a.orden - b.orden);

export const proyecto = (clave: string) => PROYECTOS.find((p) => p.clave === clave);
export const siguiente = (p: Proyecto) => PROYECTOS[(PROYECTOS.indexOf(p) + 1) % PROYECTOS.length];
export const APPS = PROYECTOS.filter((p) => p.app);
export const DESTACADOS = PROYECTOS.filter((p) => p.portada);

// La familia de Plusa (src/data/familia.json): cada app es una pieza del logo. Las que tienen página toman de ella el nombre y el color.
export type Sitio = "arriba" | "derecha" | "abajo" | "izquierda";
export const FAMILIA = (familia as { nombre?: string; pagina?: string; color?: string; sitio: Sitio }[]).map((pieza) => {
  const suyo = proyecto(pieza.pagina || "");
  return { ...pieza, nombre: pieza.nombre || suyo?.nombre || "", color: pieza.color || suyo?.punto || "currentColor" };
});

