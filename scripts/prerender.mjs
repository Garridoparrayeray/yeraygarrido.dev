import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(RAIZ, "dist");
const SITIO = "https://yeraygarrido.dev";
const IDIOMAS = ["es", "eu", "en"];
const LOCALES = { es: "es_ES", eu: "eu_ES", en: "en_GB" };
const PAGINAS = [
  { clave: "inicio", ruta: "", plantilla: "index.html", contenedor: "web", imagen: "inicio" },
  { clave: "proyectos", ruta: "proyectos/", plantilla: "caso.html", contenedor: "web", imagen: "proyectos" },
  { clave: "recorrido", ruta: "recorrido/", plantilla: "caso.html", contenedor: "web", imagen: "recorrido" },
  { clave: "medios", ruta: "medios/", plantilla: "caso.html", contenedor: "web", imagen: "medios" },
  { clave: "investigacion", ruta: "investigacion/", plantilla: "caso.html", contenedor: "web", imagen: "investigacion" },
  { clave: "servicios", ruta: "servicios/", plantilla: "caso.html", contenedor: "web", imagen: "servicios" },
  { clave: "sobre-mi", ruta: "sobre-mi/", plantilla: "caso.html", contenedor: "web", imagen: "sobre-mi" },
  { clave: "contacto", ruta: "contacto/", plantilla: "caso.html", contenedor: "web", imagen: "contacto" },
  { clave: "bideplus", ruta: "bideplus/", plantilla: "caso.html", contenedor: "web", imagen: "bideplus" },
  { clave: "gasolinera-plus", ruta: "gasolinera-plus/", plantilla: "caso.html", contenedor: "web", imagen: "gasolinera-plus" },
  { clave: "plusa", ruta: "plusa/", plantilla: "caso.html", contenedor: "web", imagen: "plusa" },
  { clave: "ygarchive", ruta: "ygarchive/", plantilla: "caso.html", contenedor: "web", imagen: "ygarchive" },
  { clave: "zalbi", ruta: "zalbi/", plantilla: "caso.html", contenedor: "web", imagen: "zalbi" },
  { clave: "galdutakoak", ruta: "galdutakoak/", plantilla: "caso.html", contenedor: "web", imagen: "galdutakoak" },
  { clave: "legal", ruta: "legal/", plantilla: "caso.html", contenedor: "web", imagen: "inicio" },
];

const escapar = (texto) => String(texto).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const prefijo = (idioma) => {
  if (idioma === "es") {
    return "";
  }
  return `${idioma}/`;
};

const direccion = (idioma, ruta) => `${SITIO}/${prefijo(idioma)}${ruta}`;

const SOBRE = {
  plusa: "https://plusa.es/#organization",
  bideplus: "https://www.bideplus.eus/#app",
  "gasolinera-plus": "https://gasolineraplus.app/#app",
  ygarchive: "https://archive.yeraygarrido.dev/#website",
  galdutakoak: "https://yeraygarrido.dev/galdutakoak/#code",
};
const PERSONA = { "@type": "Person", "@id": `${SITIO}/#person`, name: "Yeray Garrido", url: `${SITIO}/` };
const LD = /(<script type="application\/ld\+json">\s*)([\s\S]*?)(\s*<\/script>)/;
let grafoInicio = [];

const enJson = (datos) => JSON.stringify(datos).replace(/</g, "\\u003c");

const grafoPagina = (idioma, pagina, datos) => {
  const propia = direccion(idioma, pagina.ruta);
  let tipo = "WebPage";
  if (["proyectos", "medios", "investigacion"].includes(pagina.clave)) {
    tipo = "CollectionPage";
  }
  const web = {
    "@type": tipo,
    "@id": `${propia}#webpage`,
    url: propia,
    name: datos.titulo,
    description: datos.descripcion,
    inLanguage: idioma,
    isPartOf: { "@id": `${SITIO}/#website` },
    author: { "@id": PERSONA["@id"] },
    breadcrumb: { "@id": `${propia}#breadcrumb` },
  };
  const migas = {
    "@type": "BreadcrumbList",
    "@id": `${propia}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Yeray Garrido", item: direccion(idioma, "") },
      { "@type": "ListItem", position: 2, name: datos.nombre, item: propia },
    ],
  };
  const grafo = [web, migas, PERSONA];
  const sobre = SOBRE[pagina.clave];
  if (sobre) {
    const nodo = grafoInicio.find((candidato) => candidato["@id"] === sobre);
    if (!nodo) {
      throw new Error(`Falta el nodo ${sobre} en el JSON-LD de index.html`);
    }
    web.about = { "@id": sobre };
    grafo.push(nodo);
  }
  return { "@context": "https://schema.org", "@graph": grafo };
};

const etiquetas = (idioma, pagina, datos) => {
  const propia = direccion(idioma, pagina.ruta);
  const imagen = `${SITIO}/og/${pagina.imagen}-${idioma}.jpg`;
  const lineas = [
    `<title>${escapar(datos.titulo)}</title>`,
    `<meta name="description" content="${escapar(datos.descripcion)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${propia}" />`,
    ...IDIOMAS.map((otro) => `<link rel="alternate" hreflang="${otro}" href="${direccion(otro, pagina.ruta)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${direccion("es", pagina.ruta)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Yeray Garrido" />`,
    `<meta property="og:url" content="${propia}" />`,
    `<meta property="og:title" content="${escapar(datos.titulo)}" />`,
    `<meta property="og:description" content="${escapar(datos.descripcion)}" />`,
    `<meta property="og:image" content="${imagen}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapar(datos.titulo)}" />`,
    `<meta property="og:locale" content="${LOCALES[idioma]}" />`,
    ...IDIOMAS.filter((otro) => otro !== idioma).map((otro) => `<meta property="og:locale:alternate" content="${LOCALES[otro]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapar(datos.titulo)}" />`,
    `<meta name="twitter:description" content="${escapar(datos.descripcion)}" />`,
    `<meta name="twitter:image" content="${imagen}" />`,
  ];
  if (pagina.clave !== "inicio") {
    lineas.push(`<script type="application/ld+json">${enJson(grafoPagina(idioma, pagina, datos))}</script>`);
  }
  return lineas.join("\n  ");
};

const pagina404 = () => `<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Página no encontrada · Yeray Garrido</title>
  <meta name="robots" content="noindex, follow" />
  <link rel="icon" type="image/x-icon" href="/img/favicon.ico" />
  <link rel="stylesheet" href="/papers/scholar.css" />
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="/"><img src="/img/logo.webp" alt="Yeray Garrido" width="146" height="96" /><span>Yeray Garrido</span></a>
    </div>
  </header>
  <main class="wrap">
    <p class="eyebrow">404</p>
    <h1>Esta página no existe</h1>
    <p class="lead">La página que buscas no está o ha cambiado de sitio. Page not found.</p>
    <div class="actions">
      <a class="btn btn-primary" href="/">Volver al inicio</a>
      <a class="btn btn-secondary" href="/proyectos/">Ver todos los proyectos</a>
      <a class="btn btn-secondary" href="/papers/">Investigación</a>
    </div>
  </main>
</body>
</html>
`;

const enLinea = (html) => html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, archivo) => {
  const estilos = fs.readFileSync(path.join(DIST, archivo), "utf8");
  return `<style>${estilos}</style>`;
});

const MODULO = /<script type="module" crossorigin src="([^"]+)"><\/script>\s*/g;
const PRECARGA = /<link rel="modulepreload" crossorigin href="([^"]+)">\s*/g;

const trasPintar = (html) => {
  const modulos = [...html.matchAll(MODULO)].map((encontrado) => encontrado[1]);
  const precargas = [...html.matchAll(PRECARGA)].map((encontrado) => encontrado[1]);
  if (modulos.length !== 1) {
    throw new Error(`Se esperaba un único script de módulo y hay ${modulos.length}`);
  }
  const cargador = `<script>(function () {
  var hecho = false;
  var cargar = function () {
    if (hecho) {
      return;
    }
    hecho = true;
    ${JSON.stringify(precargas)}.forEach(function (ruta) { var enlace = document.createElement("link"); enlace.rel = "modulepreload"; enlace.href = ruta; document.head.appendChild(enlace); });
    var guion = document.createElement("script");
    guion.type = "module";
    guion.src = ${JSON.stringify(modulos[0])};
    document.head.appendChild(guion);
  };
  setTimeout(cargar, 2500);
  var tipos = [];
  if (window.PerformanceObserver && PerformanceObserver.supportedEntryTypes) {
    tipos = PerformanceObserver.supportedEntryTypes;
  }
  var tipo = ["largest-contentful-paint", "paint"].filter(function (posible) { return tipos.indexOf(posible) !== -1; })[0];
  if (!tipo) {
    requestAnimationFrame(function () { setTimeout(cargar); });
    return;
  }
  var observador = new PerformanceObserver(function () { observador.disconnect(); setTimeout(cargar); });
  observador.observe({ type: tipo, buffered: true });
})();</script>`;
  return html.replace(MODULO, "").replace(PRECARGA, "").replace("</body>", `${cargador}\n</body>`);
};

const plantillas = {
  "index.html": trasPintar(enLinea(fs.readFileSync(path.join(DIST, "index.html"), "utf8"))),
  "caso.html": trasPintar(enLinea(fs.readFileSync(path.join(DIST, "caso.html"), "utf8"))),
};

const bloqueInicio = plantillas["index.html"].match(LD);
if (!bloqueInicio) {
  throw new Error("index.html no tiene JSON-LD");
}
const datosInicio = JSON.parse(bloqueInicio[2]);
grafoInicio = datosInicio["@graph"];
const perfil = grafoInicio.find((nodo) => nodo["@type"] === "ProfilePage");
perfil.dateModified = new Date().toISOString();
plantillas["index.html"] = plantillas["index.html"].replace(LD, (_, apertura, contenido, cierre) => `${apertura}${enJson(datosInicio)}${cierre}`);

for (const nombre of Object.keys(plantillas)) {
  if (!plantillas[nombre].includes("<!--SEO:INICIO-->")) {
    throw new Error(`La plantilla ${nombre} no tiene la marca SEO`);
  }
}

// Las cifras de uso del momento van dentro de cada página: se ven al instante y sin saltos
const APPS = ["bide-plus", "gasolinera-plus"];
const pares = await Promise.all(
  APPS.map(async (app) => {
    const respuesta = await fetch(`https://plusa.es/api/public/apps/${app}/uso`, { signal: AbortSignal.timeout(8000) });
    const { visitors, visits } = await respuesta.json();
    if (!Number.isFinite(visitors) || !Number.isFinite(visits)) {
      throw new Error(app);
    }
    return [app, { visitors, visits }];
  }),
).catch((error) => {
  console.warn(`[prerender] sin cifras de Plusa (${error.message}): se usan las guardadas en src/web/uso.ts`);
  return [];
});
let guionUso = "";
if (pares.length > 0) {
  globalThis.__USO__ = Object.fromEntries(pares);
  guionUso = `<script>globalThis.__USO__ = ${enJson(globalThis.__USO__)};</script>\n  `;
}

let escritas = 0;
for (const idioma of IDIOMAS) {
  globalThis.__IDIOMA__ = idioma;
  const vite = await createServer({ root: RAIZ, logLevel: "error", appType: "custom", server: { middlewareMode: true } });
  const { render, cabecera } = await vite.ssrLoadModule("/src/web/servidor.tsx");
  for (const pagina of PAGINAS) {
    const datos = cabecera(pagina.clave);
    const cuerpo = render(pagina.clave);
    const vacio = `<div id="${pagina.contenedor}"></div>`;
    let html = plantillas[pagina.plantilla];
    if (!html.includes(vacio)) {
      throw new Error(`Falta ${vacio} en ${pagina.plantilla}`);
    }
    html = html.replace(/<html lang="[^"]*"/, `<html lang="${idioma}"`);
    html = html.replace(/<!--SEO:INICIO-->[\s\S]*?<!--SEO:FIN-->/, etiquetas(idioma, pagina, datos));
    html = html.replace(vacio, () => `${guionUso}<div id="${pagina.contenedor}">${cuerpo}</div>`);
    const carpeta = path.join(DIST, prefijo(idioma), pagina.ruta);
    fs.mkdirSync(carpeta, { recursive: true });
    fs.writeFileSync(path.join(carpeta, "index.html"), html, "utf8");
    escritas += 1;
  }
  await vite.close();
}

fs.writeFileSync(path.join(DIST, "404.html"), pagina404(), "utf8");
fs.rmSync(path.join(DIST, "caso.html"));
console.log(`[prerender] ${escritas} páginas y 404.html escritas en dist/`);
