import fotos from "../../data/fotos.json";
import sobre from "../../data/sobre.json";
import type { Texto } from "../idioma";
import { Enlace } from "../piezas";
import { proyecto } from "../proyectos";
import { ruta } from "../rutas";
import { T } from "../textos";

// Las fotos mías (src/data/fotos.json). Con «portada» van al carrete de la portada; las demás, a «Sobre mí».
export const FOTOS = fotos as { imagen: string; forma: string; pie: Texto; credito?: string; portada?: boolean }[];

// El enlace al proyecto donde están todas
export function VerFotos() {
  const archivo = proyecto(sobre.archivo);
  if (!archivo) {
    return null;
  }
  return <Enlace href={ruta(archivo.clave)}>{T.sobre.verFotos(archivo.nombre)}</Enlace>;
}
