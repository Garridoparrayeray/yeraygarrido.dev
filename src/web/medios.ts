import datos from "../data/medios.json";
import { IDIOMA, loc, type Texto } from "./idioma";

// Para añadir una aparición NO hace falta tocar este archivo: ejecuta `npm run medio`
// (o añade un objeto a src/data/medios.json). Guía: CONTENT_GUIDE.md → "Medios".
type Registro = {
  tipo: "tv" | "prensa" | "podcast" | "charla" | "redes";
  medio: Texto;
  fecha: string; // AAAA-MM-DD
  cuando?: { texto: Texto; hasta: string; luego: Texto }; // en vez del día exacto: «texto» hasta esa fecha y después «luego»
  titulo: Texto;
  enlace?: string;
  imagen?: string;
  credito?: Texto;
  titular?: string; // el titular tal como salió publicado: se enseña en grande
  resalta?: string; // trozo del titular que se subraya
  lengua?: string; // idioma del titular si no es el de la web: "fr"…
  traduccion?: Texto;
  imagenGrande?: string; // la de la tele a pantalla completa; si no hay, sirve «imagen»
  productos?: string[]; // de qué apps habla, por su «app.id»: sale también en la página de cada una
  destacado?: boolean; // sale primero aunque haya algo más reciente
};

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

export function formatearFecha(fecha: string): string {
  const dia = new Date(`${fecha}T12:00:00`);
  if (Number.isNaN(dia.getTime())) {
    return fecha;
  }
  if (IDIOMA === "eu") {
    return fechaEnEuskera(dia);
  }
  return new Intl.DateTimeFormat(IDIOMA, { day: "numeric", month: "long", year: "numeric" }).format(dia);
}

// Ya en el idioma de la página. Lo destacado primero, después tele y prensa, y al final las redes. Dentro de cada grupo, lo más reciente.
export const APARICIONES = (datos as Registro[])
  .map((registro, i) => ({
    ...registro,
    id: `${registro.fecha}-${i}`,
    medio: loc(registro.medio),
    titulo: loc(registro.titulo),
    credito: loc(registro.credito),
    traduccion: loc(registro.traduccion),
  }))
  .sort(
    (a, b) =>
      Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)) ||
      Number(a.tipo === "redes") - Number(b.tipo === "redes") ||
      b.fecha.localeCompare(a.fecha),
  );
export type Aparicion = (typeof APARICIONES)[number];

export const TELE = APARICIONES.filter((item) => item.tipo === "tv");
export const REDES = APARICIONES.filter((item) => item.tipo === "redes");
export const ESCRITO = APARICIONES.filter((item) => item.tipo !== "tv" && item.tipo !== "redes");
