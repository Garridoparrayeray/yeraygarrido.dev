import datos from "../../data/proyectos.json";
import { rutaCaso, type ClaveCaso } from "../casos/casos";
import { IDIOMA, type Idioma } from "../textos";

// Para añadir un proyecto a la portada basta con sumar un objeto a src/data/proyectos.json.
// Guía: CONTENT_GUIDE.md → "Proyectos de la portada".

type Texto = string | Record<Idioma, string>;

type Registro = {
  id: string;
  nombre: string;
  tipo: Texto;
  anio: string;
  texto: Texto;
  imagen?: string;
  enlace?: string;
  caso?: string; // si tiene página de caso propia, manda sobre "enlace"
  borrador?: boolean; // hueco pendiente: solo se ve en local y en la preview
};

export type Proyecto = {
  id: string;
  nombre: string;
  tipo: string;
  anio: string;
  texto: string;
  imagen: string;
  enlace: string;
  externo: boolean;
};

const enIdioma = (texto: Texto) => {
  if (typeof texto === "string") {
    return texto;
  }
  return texto[IDIOMA] || texto.es;
};

export const PROYECTOS: Proyecto[] = (datos as Registro[])
  .filter((registro) => !registro.borrador || __BORRADORES__)
  .map((registro) => {
    let enlace = registro.enlace || "";
    if (registro.caso) {
      enlace = rutaCaso(registro.caso as ClaveCaso);
    }
    return {
      id: registro.id,
      nombre: registro.nombre,
      tipo: enIdioma(registro.tipo),
      anio: registro.anio,
      texto: enIdioma(registro.texto),
      imagen: registro.imagen || "",
      enlace,
      externo: enlace.startsWith("http"),
    };
  });
