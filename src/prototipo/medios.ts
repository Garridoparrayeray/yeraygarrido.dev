import type { Idioma } from "./textos";

export type TipoAparicion = "tv" | "prensa" | "podcast" | "charla";

export type Aparicion = {
  id: string;
  tipo: TipoAparicion;
  medio: string;
  fecha: string;
  titulo: Record<Idioma, string>;
  resumen: Record<Idioma, string>;
  enlace?: string;
  imagen?: string;
};

export const ETIQUETAS_TIPO: Record<Idioma, Record<TipoAparicion, string>> = {
  es: { tv: "Televisión", prensa: "Prensa", podcast: "Podcast", charla: "Charla" },
  eu: { tv: "Telebista", prensa: "Prentsa", podcast: "Podcast", charla: "Hitzaldia" },
  en: { tv: "Television", prensa: "Press", podcast: "Podcast", charla: "Talk" },
};

// Cuando salga la entrevista de TV por Bide+ (u otras apariciones), añade aquí el objeto y el bloque se activa solo.
export const APARICIONES: Aparicion[] = [
  /*
  {
    id: "tv-bideplus-2026",
    tipo: "tv",
    medio: "ETB / Cadena",
    fecha: "Diciembre de 2026",
    titulo: {
      es: "Entrevista en televisión sobre Bide+ y el transporte público en Euskadi",
      eu: "Telebistako elkarrizketa Bide+ eta Euskadiko garraio publikoari buruz",
      en: "TV interview about Bide+ and public transport in the Basque Country",
    },
    resumen: {
      es: "Cómo nació Bide+ desde una queja en casa hasta reunir 16 redes de transporte en tiempo real.",
      eu: "Etxeko kexa batetik 16 garraio-sare denbora errealean biltzerainoko bidea.",
      en: "How Bide+ grew from a complaint at home into 16 live transit networks.",
    },
    enlace: "https://...",
    imagen: "/img/trayecto/entrevista-bideplus.webp",
  },
  */
];
