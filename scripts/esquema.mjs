// Los datos estructurados (JSON-LD) de cada página, hechos con los mismos archivos que la web.
// Buscadores y asistentes leen de aquí quién es Yeray, qué ha hecho y quién lo cuenta.
import { PAGINAS, PROYECTOS, SITIO, leer, ruta } from "./sitio.mjs";

const persona = leer("persona.json");
const papeles = leer("papers.json");
const medios = leer("medios.json");
const servicios = leer("servicios.json");
const PRINCIPAL = SITIO.idiomas[0].codigo;

export const textoEn = (idioma) => (texto) => {
  if (!texto || typeof texto === "string") {
    return texto || "";
  }
  return texto[idioma] || texto[PRINCIPAL];
};
const es = (id) => ({ "@id": id });
const YO = `${SITIO.url}/#person`;
const WEB = `${SITIO.url}/#website`;
const limpio = (nodo) => Object.fromEntries(Object.entries(nodo).filter(([, valor]) => valor !== undefined));

// Las noticias con enlace: la prueba de que lo dice alguien más
const NOTICIAS = medios
  .filter(({ tipo, enlace }) => tipo === "prensa" && enlace)
  .map((item) => ({
    productos: item.productos || [],
    nodo: limpio({
      "@type": "NewsArticle",
      "@id": `${item.enlace}#article`,
      headline: item.titular || textoEn(PRINCIPAL)(item.titulo),
      url: item.enlace,
      datePublished: item.fecha,
      inLanguage: item.lengua || PRINCIPAL,
      publisher: { "@type": "NewsMediaOrganization", name: textoEn(PRINCIPAL)(item.medio) },
      mentions: es(YO),
    }),
  }));

const nodoPersona = (idioma) => {
  const t = textoEn(idioma);
  return {
    "@type": "Person",
    "@id": YO,
    name: SITIO.nombre,
    givenName: persona.nombre,
    familyName: persona.apellido,
    url: `${SITIO.url}/`,
    image: `${SITIO.url}${persona.foto}`,
    email: `mailto:${SITIO.correo}`,
    jobTitle: t(persona.puesto),
    description: t(persona.resumen),
    worksFor: { "@type": "Organization", name: persona.trabaja.nombre, alternateName: persona.trabaja.corto },
    address: { "@type": "PostalAddress", addressRegion: persona.region, addressCountry: persona.pais },
    knowsLanguage: persona.habla,
    knowsAbout: persona.sabe,
    alumniOf: persona.estudios.map(({ nombre, url }) => limpio({ "@type": "EducationalOrganization", name: nombre, url })),
    identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: persona.orcid, url: `https://orcid.org/${persona.orcid}` },
    sameAs: SITIO.redes.map(({ enlace }) => enlace),
    subjectOf: NOTICIAS.map(({ nodo }) => es(nodo["@id"])),
  };
};
// Fuera de la portada y de «Sobre mí» basta con decir quién es
const PERSONA_CORTA = { "@type": "Person", "@id": YO, name: SITIO.nombre, url: `${SITIO.url}/` };

// Cada proyecto: lo propio de su archivo («schema») y, encima, su nombre, su texto y su autor
const nodoProyecto = (p, idioma) => {
  const t = textoEn(idioma);
  const enlace = p.enlaces.find(({ tipo }) => tipo !== "codigo" && tipo !== "play");
  const codigo = p.enlaces.find(({ tipo }) => tipo === "codigo");
  const tienda = p.enlaces.find(({ tipo }) => tipo === "play");
  const base = { name: p.nombre, url: enlace?.destino, description: `${t(p.lema)} ${t(p.que)}` };
  if (p.familia) {
    return limpio({ ...base, founder: es(YO), ...p.schema });
  }
  const nodo = { ...base, ...p.schema, creator: es(YO) };
  if (p.app) {
    const casa = PROYECTOS.find(({ familia }) => familia);
    nodo.offers = { "@type": "Offer", price: "0", priceCurrency: "EUR" };
    nodo.publisher = casa && es(casa.schema["@id"]);
    nodo.installUrl = tienda && tienda.destino.split("&")[0];
    nodo.subjectOf = NOTICIAS.filter(({ productos }) => productos.includes(p.app.id)).map(({ nodo: noticia }) => es(noticia["@id"]));
  }
  if (p.schema["@type"] === "SoftwareSourceCode") {
    nodo.codeRepository = codigo?.destino;
  }
  return limpio(nodo);
};

const NODOS_PAPELES = papeles.map((p) => {
  const doi = p.doiUrl || `https://doi.org/${p.doi}`;
  const lengua = p.langBadge.toLowerCase();
  return {
    "@type": "ScholarlyArticle",
    "@id": `${SITIO.url}/papers/${p.slug}/#article`,
    headline: p.title[lengua] || p.title.en,
    author: es(YO),
    datePublished: p.date,
    inLanguage: lengua,
    identifier: doi,
    sameAs: doi,
    url: `${SITIO.url}/papers/${p.slug}/`,
    publisher: { "@type": "Organization", name: "Zenodo" },
    isAccessibleForFree: true,
  };
});

const nodoWeb = (idioma) => ({
  "@type": "WebSite",
  "@id": WEB,
  url: `${SITIO.url}/`,
  name: SITIO.nombre,
  alternateName: SITIO.url.replace("https://", ""),
  description: textoEn(idioma)(persona.resumen),
  inLanguage: SITIO.idiomas.map(({ codigo }) => codigo),
  publisher: es(YO),
});

export const esquema = (clave, idioma, { titulo, descripcion, nombre }) => {
  const t = textoEn(idioma);
  const propia = `${SITIO.url}${ruta(clave, idioma)}`;
  const pagina = { url: propia, name: titulo, description: descripcion, inLanguage: idioma, isPartOf: es(WEB) };
  if (clave === "inicio") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        nodoWeb(idioma),
        { "@type": "ProfilePage", "@id": `${propia}#webpage`, ...pagina, mainEntity: es(YO), dateModified: new Date().toISOString() },
        nodoPersona(idioma),
        ...PROYECTOS.map((p) => nodoProyecto(p, idioma)),
        ...NODOS_PAPELES,
        ...NOTICIAS.map(({ nodo }) => nodo),
      ],
    };
  }
  const p = PROYECTOS.find((proyecto) => proyecto.clave === clave);
  const suya = PAGINAS.find((otra) => otra.clave === clave);
  const proyectos = PAGINAS.find((otra) => otra.clave === "proyectos");
  const pasos = [["inicio", SITIO.nombre]];
  if (p) {
    pasos.push(["proyectos", t(proyectos.nombre)]);
  }
  pasos.push([clave, nombre]);
  const web = {
    "@type": suya?.schema || "WebPage",
    "@id": `${propia}#webpage`,
    ...pagina,
    author: es(YO),
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: pasos.map(([paso, texto], i) => ({ "@type": "ListItem", position: i + 1, name: texto, item: `${SITIO.url}${ruta(paso, idioma)}` })),
    },
  };
  const grafo = [web];
  if (clave === "sobre-mi") {
    web.mainEntity = es(YO);
    grafo.push(nodoPersona(idioma));
  } else {
    grafo.push(PERSONA_CORTA);
  }
  if (p) {
    web.mainEntity = es(p.schema["@id"]);
    grafo.push(nodoProyecto(p, idioma), ...NOTICIAS.filter(({ productos }) => p.app && productos.includes(p.app.id)).map(({ nodo }) => nodo));
  }
  if (clave === "medios") {
    grafo.push(...NOTICIAS.map(({ nodo }) => nodo));
  }
  if (clave === "investigacion") {
    grafo.push(...NODOS_PAPELES);
  }
  if (clave === "servicios") {
    grafo.push(
      ...servicios.map((servicio) => ({
        "@type": "Service",
        name: t(servicio.titulo),
        description: t(servicio.texto),
        provider: es(YO),
        areaServed: { "@type": "AdministrativeArea", name: persona.region },
      })),
    );
  }
  return { "@context": "https://schema.org", "@graph": grafo };
};
