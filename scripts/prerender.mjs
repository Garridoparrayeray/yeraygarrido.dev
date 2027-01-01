import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { CLAVES, IDIOMAS, PAGINAS, PROYECTOS, RAIZ, SITIO, ruta } from "./sitio.mjs";

const DIST = path.join(RAIZ, "dist");
const REGIONES = Object.fromEntries(SITIO.idiomas.map(({ codigo, region }) => [codigo, region]));
const COLECCIONES = PAGINAS.filter(({ coleccion }) => coleccion).map(({ clave }) => clave);

const escapar = (texto) => String(texto).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const direccion = (idioma, clave) => `${SITIO.url}${ruta(clave, idioma)}`;

const PERSONA = { "@type": "Person", "@id": `${SITIO.url}/#person`, name: SITIO.nombre, url: `${SITIO.url}/` };
const LD = /(<script type="application\/ld\+json">\s*)([\s\S]*?)(\s*<\/script>)/;
let grafoInicio = [];

const enJson = (datos) => JSON.stringify(datos).replace(/</g, "\\u003c");

const grafoPagina = (idioma, clave, datos) => {
  const propia = direccion(idioma, clave);
  let tipo = "WebPage";
  if (COLECCIONES.includes(clave)) {
    tipo = "CollectionPage";
  }
  const web = {
    "@type": tipo,
    "@id": `${propia}#webpage`,
    url: propia,
    name: datos.titulo,
    description: datos.descripcion,
    inLanguage: idioma,
    isPartOf: { "@id": `${SITIO.url}/#website` },
    author: { "@id": PERSONA["@id"] },
    breadcrumb: { "@id": `${propia}#breadcrumb` },
  };
  const migas = {
    "@type": "BreadcrumbList",
    "@id": `${propia}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITIO.nombre, item: direccion(idioma, "inicio") },
      { "@type": "ListItem", position: 2, name: datos.nombre, item: propia },
    ],
  };
  const grafo = [web, migas, PERSONA];
  const sobre = PROYECTOS.find((proyecto) => proyecto.clave === clave)?.schema;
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

const etiquetas = (idioma, clave, datos) => {
  const propia = direccion(idioma, clave);
  const imagen = `${SITIO.url}/og/${clave}-${idioma}.jpg`;
  const lineas = [
    `<title>${escapar(datos.titulo)}</title>`,
    `<meta name="description" content="${escapar(datos.descripcion)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
    `<link rel="canonical" href="${propia}" />`,
    ...IDIOMAS.map((otro) => `<link rel="alternate" hreflang="${otro}" href="${direccion(otro, clave)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${direccion(IDIOMAS[0], clave)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITIO.nombre}" />`,
    `<meta property="og:url" content="${propia}" />`,
    `<meta property="og:title" content="${escapar(datos.titulo)}" />`,
    `<meta property="og:description" content="${escapar(datos.descripcion)}" />`,
    `<meta property="og:image" content="${imagen}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapar(datos.titulo)}" />`,
    `<meta property="og:locale" content="${REGIONES[idioma]}" />`,
    ...IDIOMAS.filter((otro) => otro !== idioma).map((otro) => `<meta property="og:locale:alternate" content="${REGIONES[otro]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapar(datos.titulo)}" />`,
    `<meta name="twitter:description" content="${escapar(datos.descripcion)}" />`,
    `<meta name="twitter:image" content="${imagen}" />`,
  ];
  if (clave !== "inicio") {
    lineas.push(`<script type="application/ld+json">${enJson(grafoPagina(idioma, clave, datos))}</script>`);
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
const APPS = PROYECTOS.flatMap(({ app }) => app?.id || []);
const pares = (
  await Promise.all(
    APPS.map(async (app) => {
      try {
        const respuesta = await fetch(`${SITIO.plusa.api}/apps/${app}/uso`, { signal: AbortSignal.timeout(8000) });
        const { visitors, visits } = await respuesta.json();
        if (!Number.isFinite(visitors) || !Number.isFinite(visits)) {
          throw new Error("respuesta sin cifras");
        }
        return [[app, { visitors, visits }]];
      } catch (error) {
        console.warn(`[prerender] ${app}: ${error.message}. Se usan las cifras de src/data/proyectos`);
        return [];
      }
    }),
  )
).flat();
let guionUso = "";
if (pares.length > 0) {
  globalThis.__USO__ = Object.fromEntries(pares);
  guionUso = `<script>globalThis.__USO__ = ${enJson(globalThis.__USO__)};</script>\n  `;
}

const VACIO = '<div id="web"></div>';
let escritas = 0;
for (const idioma of IDIOMAS) {
  globalThis.__IDIOMA__ = idioma;
  const vite = await createServer({ root: RAIZ, logLevel: "error", appType: "custom", server: { middlewareMode: true } });
  const { render, cabecera } = await vite.ssrLoadModule("/src/web/servidor.tsx");
  for (const clave of CLAVES) {
    let html = plantillas["caso.html"];
    if (clave === "inicio") {
      html = plantillas["index.html"];
    }
    if (!html.includes(VACIO)) {
      throw new Error(`Falta ${VACIO} en la plantilla de ${clave}`);
    }
    const datos = cabecera(clave);
    const cuerpo = render(clave);
    html = html.replace(/<html lang="[^"]*"/, `<html lang="${idioma}"`);
    html = html.replace(/<!--SEO:INICIO-->[\s\S]*?<!--SEO:FIN-->/, () => etiquetas(idioma, clave, datos));
    html = html.replace(VACIO, () => `${guionUso}<div id="web">${cuerpo}</div>`);
    const carpeta = path.join(DIST, ruta(clave, idioma));
    fs.mkdirSync(carpeta, { recursive: true });
    fs.writeFileSync(path.join(carpeta, "index.html"), html, "utf8");
    escritas += 1;
  }
  await vite.close();
}

fs.writeFileSync(path.join(DIST, "404.html"), pagina404(), "utf8");
fs.rmSync(path.join(DIST, "caso.html"));
console.log(`[prerender] ${escritas} páginas y 404.html escritas en dist/`);
