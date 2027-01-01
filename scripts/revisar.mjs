/**
 * Revisa src/data antes de construir: que no falte un idioma, una foto ni una página enlazada.
 * Se ejecuta solo con `npm run build`. Para pasarlo a mano: npm run revisar
 */
import fs from "node:fs";
import path from "node:path";
import { CLAVES, DATOS, IDIOMAS, PAGINAS, PROYECTOS, RAIZ, SITIO, leer } from "./sitio.mjs";

const fallos = [];
const falla = (donde, que) => fallos.push(`  ${donde}: ${que}`);

// 1. Cada texto en todos los idiomas, y cada archivo de public/ en su sitio
const mirar = (valor, donde) => {
  if (typeof valor === "string") {
    if (/^\/[^?#{]+\.(webp|png|jpe?g|svg|pdf|mp4)$/.test(valor) && !fs.existsSync(path.join(RAIZ, "public", valor))) {
      falla(donde, `no existe public${valor}`);
    }
    return;
  }
  if (!valor || typeof valor !== "object") {
    return;
  }
  const claves = Object.keys(valor);
  if (claves.length > 0 && claves.every((clave) => /^[a-z]{2}$/.test(clave))) {
    IDIOMAS.filter((idioma) => !valor[idioma] || valor[idioma].length === 0).forEach((idioma) => falla(donde, `falta el texto en «${idioma}»`));
  }
  Object.entries(valor).forEach(([clave, dentro]) => mirar(dentro, `${donde} → ${clave}`));
};
const ARCHIVOS = ["contacto", "familia", "fotos", "investigacion", "legal", "medios", "otherProjects", "paginas", "persona", "portada", "recorrido", "servicios", "sitio", "sobre"].map((nombre) => `${nombre}.json`);
ARCHIVOS.forEach((archivo) => mirar(leer(archivo), archivo));
PROYECTOS.forEach((p) => mirar(p, `proyectos/${p.clave}.json`));

// 2. Las páginas que se enlazan existen
const enlaza = (donde, clave) => {
  if (clave && !CLAVES.includes(clave)) {
    falla(donde, `enlaza a la página «${clave}», que no existe`);
  }
};
leer("recorrido.json").forEach((hito, i) => enlaza(`recorrido.json → ${i}`, hito.pagina));
leer("servicios.json").forEach((servicio, i) => enlaza(`servicios.json → ${i}`, servicio.enlace.pagina));
leer("familia.json").forEach((pieza, i) => enlaza(`familia.json → ${i}`, pieza.pagina));
leer("portada.json").trabajado.forEach((sitio, i) => enlaza(`portada.json → trabajado → ${i}`, sitio.pagina));
Object.entries(SITIO.enlacesAntiguos).forEach(([ancla, clave]) => enlaza(`sitio.json → enlacesAntiguos → ${ancla}`, clave));
enlaza("sobre.json → archivo", leer("sobre.json").archivo);
const APPS = PROYECTOS.flatMap(({ app }) => app?.id || []);
leer("medios.json").forEach((item, i) => (item.productos || []).filter((app) => !APPS.includes(app)).forEach((app) => falla(`medios.json → ${i}`, `habla de «${app}», que no es el app.id de ningún proyecto`)));

// 3. Cada proyecto, completo y sin pisarse con otro
const repetidas = CLAVES.filter((clave, i) => CLAVES.indexOf(clave) !== i);
repetidas.forEach((clave) => falla("src/data", `hay dos páginas con la dirección «${clave}»`));
PROYECTOS.forEach((p, i) => {
  const donde = `proyectos/${p.clave}.json`;
  ["orden", "grupo", "nombre", "ano", "tipo", "lema", "que", "enlaces", "foto", "nace"].filter((campo) => !p[campo]).forEach((campo) => falla(donde, `falta «${campo}»`));
  if (!["propio", "cliente"].includes(p.grupo)) {
    falla(donde, "«grupo» tiene que ser «propio» o «cliente»");
  }
  if (i > 0 && p.orden === PROYECTOS[i - 1].orden) {
    falla(donde, `tiene el mismo «orden» que ${PROYECTOS[i - 1].clave}`);
  }
  if (p.portada && !p.cifras?.[p.portada.cifra]) {
    falla(donde, `«portada» usa la cifra ${p.portada.cifra}, que no está en «cifras»`);
  }
});

// 4. El logo de Plusa tiene cuatro piezas, una por lado
const lados = leer("familia.json").map(({ sitio }) => sitio).sort().join();
if (lados !== "abajo,arriba,derecha,izquierda") {
  falla("familia.json", "tiene que haber una app en cada sitio: arriba, derecha, abajo e izquierda");
}

// 5. Cada página tiene quien la pinte, e imagen para compartir
const componentes = fs.readFileSync(path.join(RAIZ, "src/web/paginas/index.ts"), "utf8");
PAGINAS.filter(({ clave }) => !new RegExp(`^ {2}"?${clave}"?: `, "m").test(componentes)).forEach(({ clave }) => falla("paginas.json", `«${clave}» no tiene componente en src/web/paginas/index.ts`));
CLAVES.forEach((clave) =>
  IDIOMAS.filter((idioma) => !fs.existsSync(path.join(RAIZ, "public/og", `${clave}-${idioma}.jpg`))).forEach((idioma) => falla(`public/og/${clave}-${idioma}.jpg`, "no existe. Se crea con: npm run compartir")),
);

// 6. Títulos y descripciones que quepan en los buscadores, y ninguno repetido
const vistos = new Map();
[...PAGINAS, ...PROYECTOS].forEach(({ clave, seo }) => {
  IDIOMAS.forEach((idioma) => {
    const titulo = seo?.titulo?.[idioma];
    const descripcion = seo?.descripcion?.[idioma];
    const donde = `${clave} → seo → ${idioma}`;
    if (titulo && titulo.length > 60) {
      falla(donde, `el título tiene ${titulo.length} letras; caben 60`);
    }
    if (descripcion && (descripcion.length < 70 || descripcion.length > 165)) {
      falla(donde, `la descripción tiene ${descripcion.length} letras; mejor entre 70 y 165`);
    }
    [titulo, descripcion].filter(Boolean).forEach((texto) => {
      if (vistos.has(texto)) {
        falla(donde, `repite el texto de ${vistos.get(texto)}`);
      }
      vistos.set(texto, donde);
    });
  });
});
PROYECTOS.filter((p) => !p.seo || !p.schema?.["@type"] || !p.schema["@id"]).forEach((p) => falla(`proyectos/${p.clave}.json`, "falta «seo» o «schema» (con @type y @id)"));

if (fallos.length > 0) {
  console.error(`[revisar] hay ${fallos.length} cosas que arreglar en ${path.relative(RAIZ, DATOS)}:\n${fallos.join("\n")}`);
  process.exit(1);
}
console.log(`[revisar] todo en orden: ${CLAVES.length} páginas en ${IDIOMAS.length} idiomas`);
