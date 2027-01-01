/**
 * Imágenes que salen al compartir un enlace (public/og/*.jpg), una por página e idioma.
 * Solo hace falta repetirlo si cambian los textos o las fotos:  node scripts/imagenes-compartir.mjs
 * Necesita Playwright (npx playwright install chromium); por eso no va en la construcción normal.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA = path.join(RAIZ, "public", "og");
const incrustar = (ruta, tipo) => `data:${tipo};base64,${fs.readFileSync(path.join(RAIZ, "public", ruta)).toString("base64")}`;
const fuente = incrustar("fonts/schibsted-var.woff2", "font/woff2");
const foto = (nombre) => incrustar(`img/web/${nombre}.webp`, "image/webp");

const estilos = `@font-face{font-family:Schib;src:url(${fuente});font-weight:400 900}*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;background:#f5f3ee;color:#0a0a0c;font-family:Schib;position:relative}
.foto{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.lado{position:absolute;right:0;top:0;width:470px;height:630px;overflow:hidden}.lado>img{width:100%;height:100%;object-fit:cover}
.movil{position:absolute;left:50%;top:64px;width:290px;height:602px;margin-left:-145px;padding:8px;background:#0a0a0c;border-radius:40px}.movil img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:33px}
svg{position:absolute;left:56px;top:50px;width:118px}h1{position:absolute;left:56px;bottom:170px;max-width:1080px;font-weight:800;line-height:.92;letter-spacing:-.06em;margin-left:-.04em}p{position:absolute;left:56px;top:482px;font-weight:550;font-size:31px;line-height:1.18;letter-spacing:-.025em}`;
const logo = (trazo) => `<svg viewBox="-20 -780 2060 800"><path fill="currentColor" d="${trazo}"/><circle cx="1924.7" cy="-73.9" r="89.9" fill="#d5c6b1"/></svg>`;

const navegador = await chromium.launch();
for (const idioma of ["es", "eu", "en"]) {
  globalThis.__IDIOMA__ = idioma;
  const vite = await createServer({ root: RAIZ, logLevel: "error", appType: "custom", server: { middlewareMode: true, hmr: false, ws: false } });
  const { CLAVES, esProyecto } = await vite.ssrLoadModule("/src/web/rutas.ts");
  const { T } = await vite.ssrLoadModule("/src/web/textos.ts");
  const { ficha } = await vite.ssrLoadModule("/src/web/proyectos.ts");
  const { LETRAS } = await vite.ssrLoadModule("/src/web/piezas.tsx");
  const hojas = CLAVES.filter((clave) => clave !== "legal").map((clave) => {
    if (clave === "inicio") {
      return [clave, `<img class="foto" src="${foto("grabacion-1")}">${logo(LETRAS)}<h1 style="bottom:auto;top:140px;font-size:84px">${T.inicio.titular.join("<br>")}</h1>`];
    }
    if (esProyecto(clave)) {
      const p = ficha(clave);
      let lado = `<div class="lado" style="background:#d5c6b1"><img src="${foto(p.foto)}" style="object-position:0 0"></div>`;
      if (p.moviles || p.pantallas) {
        let fondo = "#01573c";
        if (clave !== "bideplus") {
          fondo = "#d5c6b1";
        }
        lado = `<div class="lado" style="background:${fondo}"><div class="movil"><img src="${foto((p.pantallas || p.moviles)[0])}"></div></div>`;
      }
      let cuerpo = 126;
      if (p.nombre.length > 8) {
        cuerpo = 104;
      }
      return [clave, `${logo(LETRAS)}${lado}<h1 style="font-size:${cuerpo}px">${p.nombre}</h1><p style="max-width:600px">${p.lema}</p>`];
    }
    let titulo = T.contacto.titulo;
    let texto = T.inicio.tuyoTexto;
    if (clave !== "contacto") {
      [titulo, texto] = T.secciones[clave];
    }
    return [clave, `${logo(LETRAS)}<h1 style="font-size:150px">${titulo}</h1><p style="max-width:960px">${texto}</p>`];
  });
  await Promise.all(
    hojas.map(async ([clave, cuerpo]) => {
      const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
      await pagina.setContent(`<!doctype html><meta charset="utf-8"><style>${estilos}</style>${cuerpo}`);
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.screenshot({ path: path.join(SALIDA, `${clave}-${idioma}.jpg`), type: "jpeg", quality: 84 });
      await pagina.close();
    }),
  );
  await vite.close();
}
await navegador.close();
console.log("[compartir] imágenes escritas en public/og/");
