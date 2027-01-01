import type { Idioma } from "./textos";
import datos from "../data/medios.json";

// Para añadir una aparición NO hace falta tocar este archivo: ejecuta `npm run medio`
// (o añade un objeto a src/data/medios.json). Guía: CONTENT_GUIDE.md → "Medios".

export type TipoAparicion = "tv" | "prensa" | "podcast" | "charla" | "redes";

type Texto = string | Partial<Record<Idioma, string>>;

type Registro = {
  tipo: TipoAparicion;
  medio: string;
  fecha: string; // AAAA-MM-DD
  titulo: Texto;
  resumen?: Texto;
  enlace?: string;
  imagen?: string;
  credito?: Texto;
  producto?: string; // "gasolinera-plus", "bide-plus"…: sale también en el capítulo de esa app
  destacado?: boolean; // sale grande aunque haya algo más reciente
  borrador?: boolean; // hueco pendiente: solo se ve en local y en la preview
};

export type Aparicion = {
  id: string;
  tipo: TipoAparicion;
  medio: string;
  fecha: string;
  titulo: Record<Idioma, string>;
  resumen: Record<Idioma, string>;
  enlace?: string;
  imagen?: string;
  credito?: Record<Idioma, string>;
  producto?: string;
  destacado?: boolean;
};

export const ETIQUETAS_TIPO: Record<Idioma, Record<TipoAparicion, string>> = {
  es: { tv: "Televisión", prensa: "Prensa", podcast: "Podcast", charla: "Charla", redes: "Redes sociales" },
  eu: { tv: "Telebista", prensa: "Prentsa", podcast: "Podcast", charla: "Hitzaldia", redes: "Sare sozialak" },
  en: { tv: "Television", prensa: "Press", podcast: "Podcast", charla: "Talk", redes: "Social media" },
};

const IDIOMAS: Idioma[] = ["es", "eu", "en"];

// Si falta un idioma se usa el castellano; si el texto es una cadena, vale para los tres.
function enTresIdiomas(texto: Texto | undefined): Record<Idioma, string> {
  const salida = {} as Record<Idioma, string>;
  const base = typeof texto === "string" ? texto : texto?.es || Object.values(texto || {})[0] || "";
  IDIOMAS.forEach((idioma) => {
    salida[idioma] = typeof texto === "string" ? texto : texto?.[idioma] || base;
  });
  return salida;
}

const HILABETEAK = ["urtarril", "otsail", "martxo", "apiril", "maiatz", "ekain", "uztail", "abuztu", "irail", "urri", "azaro", "abendu"];

// A mano, porque hay navegadores sin datos de euskera que la escribirían en inglés
function fechaEnEuskera(dia: Date): string {
  const anio = dia.getFullYear();
  const fin = anio % 20;
  let sufijo = "ko";
  if ([1, 5, 10, 15].includes(fin)) {
    sufijo = "eko";
  }
  const numero = dia.getDate();
  let articulo = "a";
  if (numero === 11 || numero === 31) {
    articulo = "";
  }
  return `${anio}${sufijo} ${HILABETEAK[dia.getMonth()]}aren ${numero}${articulo}`;
}

export function formatearFecha(fecha: string, idioma: Idioma): string {
  const dia = new Date(`${fecha}T12:00:00`);
  if (Number.isNaN(dia.getTime())) {
    return fecha;
  }
  if (idioma === "eu") {
    return fechaEnEuskera(dia);
  }
  return new Intl.DateTimeFormat(idioma, { day: "numeric", month: "long", year: "numeric" }).format(dia);
}

// Lo marcado como destacado primero y después lo más reciente. El primero se enseña grande; el resto, en lista.
export const APARICIONES: Aparicion[] = (datos as Registro[])
  .filter((registro) => !registro.borrador)
  .map((registro, i) => ({
    id: `${registro.fecha}-${registro.medio}-${i}`,
    tipo: registro.tipo,
    medio: registro.medio,
    fecha: registro.fecha,
    titulo: enTresIdiomas(registro.titulo),
    resumen: enTresIdiomas(registro.resumen),
    enlace: registro.enlace,
    imagen: registro.imagen,
    credito: registro.credito ? enTresIdiomas(registro.credito) : undefined,
    producto: registro.producto,
    destacado: registro.destacado,
  }))
  .sort((a, b) => Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)) || b.fecha.localeCompare(a.fecha));
