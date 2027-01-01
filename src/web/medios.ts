import { IDIOMA, type Idioma } from "./rutas";
import datos from "../data/medios.json";

// Para añadir una aparición NO hace falta tocar este archivo: ejecuta `npm run medio`
// (o añade un objeto a src/data/medios.json). Guía: CONTENT_GUIDE.md → "Medios".

export type TipoAparicion = "tv" | "prensa" | "podcast" | "charla" | "redes";

type Texto = string | Partial<Record<Idioma, string>>;

type Registro = {
  tipo: TipoAparicion;
  medio: Texto;
  fecha: string; // AAAA-MM-DD
  cuando?: { texto: Texto; hasta: string; luego: Texto }; // en vez del día exacto: «texto» hasta esa fecha y después «luego»
  titulo: Texto;
  resumen?: Texto;
  enlace?: string;
  imagen?: string;
  credito?: Texto;
  titular?: string; // el titular tal como salió publicado: se enseña en grande
  resalta?: string; // trozo del titular que se subraya
  lengua?: string; // idioma del titular si no es el de la web: "fr"…
  traduccion?: Texto;
  producto?: string; // "gasolinera-plus", "bide-plus"…: sale también en el capítulo de esa app
  destacado?: boolean; // sale grande aunque haya algo más reciente
};

export type Aparicion = {
  id: string;
  tipo: TipoAparicion;
  medio: string;
  fecha: string;
  cuando?: { texto: string; hasta: string; luego: string };
  titulo: Record<Idioma, string>;
  resumen: Record<Idioma, string>;
  enlace?: string;
  imagen?: string;
  credito?: Record<Idioma, string>;
  titular?: string;
  resalta?: string;
  lengua?: string;
  traduccion?: Record<Idioma, string>;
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

// Lo destacado primero (sale grande), después tele y prensa, y al final las redes. Dentro de cada grupo, lo más reciente.
export const APARICIONES: Aparicion[] = (datos as Registro[])
  .map((registro, i) => ({
    id: `${registro.fecha}-${i}`,
    tipo: registro.tipo,
    medio: enTresIdiomas(registro.medio)[IDIOMA],
    fecha: registro.fecha,
    cuando: registro.cuando && { texto: enTresIdiomas(registro.cuando.texto)[IDIOMA], hasta: registro.cuando.hasta, luego: enTresIdiomas(registro.cuando.luego)[IDIOMA] },
    titulo: enTresIdiomas(registro.titulo),
    resumen: enTresIdiomas(registro.resumen),
    enlace: registro.enlace,
    imagen: registro.imagen,
    credito: registro.credito ? enTresIdiomas(registro.credito) : undefined,
    titular: registro.titular,
    resalta: registro.resalta,
    lengua: registro.lengua,
    traduccion: registro.traduccion ? enTresIdiomas(registro.traduccion) : undefined,
    producto: registro.producto,
    destacado: registro.destacado,
  }))
  .sort(
    (a, b) =>
      Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)) ||
      Number(a.tipo === "redes") - Number(b.tipo === "redes") ||
      b.fecha.localeCompare(a.fecha),
  );
