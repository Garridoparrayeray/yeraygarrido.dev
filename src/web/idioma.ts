import sitio from "../data/sitio.json";

// Los idiomas salen de src/data/sitio.json. El primero es el principal: va en la raíz y sustituye a lo que falte.
export type Idioma = string;
export const IDIOMAS = sitio.idiomas;
const PRINCIPAL = IDIOMAS[0].codigo;

const leerIdioma = (): Idioma => {
  if (typeof window === "undefined") {
    return (globalThis as { __IDIOMA__?: Idioma }).__IDIOMA__ || PRINCIPAL;
  }
  const prefijo = window.location.pathname.split("/")[1];
  return IDIOMAS.find(({ codigo }) => codigo === prefijo)?.codigo || PRINCIPAL;
};

export const IDIOMA = leerIdioma();
const PROPIO = IDIOMAS.find(({ codigo }) => codigo === IDIOMA)!;

// «/» en el idioma principal y «/eu/», «/en/»… en los demás
export const raiz = (idioma: Idioma = IDIOMA) => {
  if (idioma === PRINCIPAL) {
    return "/";
  }
  return `/${idioma}/`;
};

// Un texto de src/data: una cadena si es igual en todos los idiomas, o uno por idioma
export type Texto<T = string> = T | Partial<Record<Idioma, T>>;
export const loc = <T extends string | string[] = string>(texto: Texto<T> | undefined): T => {
  if (typeof texto === "string" || Array.isArray(texto)) {
    return texto as T;
  }
  const textos = (texto || {}) as Partial<Record<Idioma, T>>;
  return textos[IDIOMA] || textos[PRINCIPAL] || ("" as T);
};

// 12421 → 12.421 (12,421 en inglés). A mano, para que salga igual en el servidor y en todos los navegadores.
export const conMiles = (valor: number) => String(Math.round(valor)).replace(/\B(?=(\d{3})+$)/g, PROPIO.miles);
export const porcentaje = (valor: number) => PROPIO.porcentaje.replace("{n}", String(valor));

// «Bide+ y Gasolinera+», «a, b y c»
export const unir = (nombres: string[]) => {
  if (nombres.length < 2) {
    return nombres.join("");
  }
  return `${nombres.slice(0, -1).join(", ")} ${PROPIO.y} ${nombres[nombres.length - 1]}`;
};
