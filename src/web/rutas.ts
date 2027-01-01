export type Idioma = "es" | "eu" | "en";

export const IDIOMAS: Idioma[] = ["es", "eu", "en"];
export const NOMBRES_IDIOMA: Record<Idioma, string> = { es: "Castellano", eu: "Euskara", en: "English" };

const leerIdioma = (): Idioma => {
  if (typeof window === "undefined") {
    return (globalThis as { __IDIOMA__?: Idioma }).__IDIOMA__ || "es";
  }
  const prefijo = window.location.pathname.split("/")[1];
  return IDIOMAS.find((codigo) => codigo === prefijo) || "es";
};

export const IDIOMA = leerIdioma();

export const PROYECTOS = ["bideplus", "gasolinera-plus", "plusa", "ygarchive", "zalbi", "galdutakoak"] as const;
export type ClaveProyecto = (typeof PROYECTOS)[number];

export const SECCIONES = ["proyectos", "recorrido", "medios", "investigacion", "servicios", "sobre-mi"] as const;
export type ClaveSeccion = (typeof SECCIONES)[number];

export type Clave = "inicio" | "contacto" | "legal" | ClaveSeccion | ClaveProyecto;
export const CLAVES: Clave[] = ["inicio", ...SECCIONES, "contacto", "legal", ...PROYECTOS];

export const ruta = (clave: Clave, idioma: Idioma = IDIOMA) => {
  let base = "/";
  if (idioma !== "es") {
    base = `/${idioma}/`;
  }
  if (clave === "inicio") {
    return base;
  }
  return `${base}${clave}/`;
};

// La página que corresponde a una dirección, o null si no es de esta web (papers, PDF, otros dominios…)
export const claveDe = (direccion: string): Clave | null => CLAVES.find((clave) => ruta(clave) === direccion || ruta(clave) === `${direccion}/`) || null;

export const esProyecto = (clave: string): clave is ClaveProyecto => (PROYECTOS as readonly string[]).includes(clave);
