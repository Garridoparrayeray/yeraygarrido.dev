import { PROYECTOS, esProyecto, type Clave } from "./rutas";
import { FICHAS, ficha } from "./proyectos";
import { LEGAL } from "./legal";
import { T } from "./textos";
import { IDIOMA } from "./rutas";

// Título y descripción de cada página, para el navegador, los buscadores y al compartir
export const cabecera = (clave: Clave): { titulo: string; descripcion: string; nombre: string } => {
  const con = (nombre: string, descripcion: string, titulo = nombre) => ({ titulo: `${titulo} · Yeray Garrido`, descripcion, nombre });
  if (clave === "inicio") {
    return { titulo: T.titulo, descripcion: T.descripcion, nombre: "Yeray Garrido" };
  }
  if (clave === "contacto") {
    return con(T.menu.contacto, T.contacto.descripcion);
  }
  if (clave === "legal") {
    return con(LEGAL[IDIOMA].titulo, LEGAL[IDIOMA].descripcion);
  }
  if (esProyecto(clave)) {
    const p = ficha(clave);
    return con(p.nombre, `${p.lema} ${p.que}`, `${p.nombre}, ${p.tipo.toLowerCase()}`);
  }
  const nombre = T.secciones[clave][0];
  const descripciones: Record<string, string> = {
    proyectos: `${T.secciones.proyectos[1]}: ${PROYECTOS.map((p) => FICHAS[p].nombre).join(", ")}, Pelotazo, noteplus.`,
    recorrido: `${T.recorrido.entrada} Yeray Garrido, Getxo.`,
    medios: T.medios.descripcion,
    investigacion: `${T.investigacion.entrada} ${T.investigacion.nota}`,
    servicios: `${T.servicios.entrada} ${T.servicios.lista.map(([titulo]) => titulo).join(", ")}. Yeray Garrido.`,
    "sobre-mi": `${T.sobre.parrafos.join(" ")}`,
  };
  return con(nombre, descripciones[clave]);
};
