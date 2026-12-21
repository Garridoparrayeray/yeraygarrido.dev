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
  {
    id: "prensa-sudouest-gasolinera-2026",
    tipo: "prensa",
    medio: "Sud Ouest",
    fecha: "20/12/2026",
    titulo: {
      es: "Gasolinera+ sale en Sud Ouest",
      eu: "Gasolinera+ Sud Ouest egunkarian",
      en: "Gasolinera+ in Sud Ouest",
    },
    resumen: {
      es: "El diario francés Sud Ouest publicó un artículo sobre Gasolinera+, la app gratuita y sin publicidad que compara precios de carburantes en cuatro países. En francés, para suscriptores.",
      eu: "Sud Ouest egunkari frantsesak Gasolinera+ aplikazioari buruzko artikulua argitaratu zuen: doakoa, publizitaterik gabekoa, eta lau herrialdetako erregaien prezioak alderatzen ditu. Frantsesez, harpidedunentzat.",
      en: "French daily Sud Ouest ran a piece on Gasolinera+, the free, ad-free app that compares fuel prices across four countries. In French, subscribers only.",
    },
    enlace: "https://www.sudouest.fr/pyrenees-atlantiques/hendaye/prix-des-carburants-en-france-ce-basque-propose-une-application-transfrontaliere-gratuite-et-sans-publicite-pour-trouver-les-stations-les-moins-cheres-31785310.php",
    imagen: "/img/trayecto/sudouest-gasolinera.webp",
  },
];
