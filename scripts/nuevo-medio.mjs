/**
 * Añade una aparición en medios sin tocar código:  npm run medio
 * Pregunta los datos, copia la foto a public/img/medios/ y guarda en src/data/medios.json.
 * Solo el título en castellano es obligatorio; si dejas vacío euskera o inglés, se usa el castellano.
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const JSON_RUTA = path.join(RAIZ, "src", "data", "medios.json");
const FOTOS = path.join(RAIZ, "public", "img", "medios");
const TIPOS = { 1: "tv", 2: "prensa", 3: "podcast", 4: "charla", 5: "redes" };

const rl = readline.createInterface({ input: process.stdin });
const lineas = rl[Symbol.asyncIterator]();
const preguntar = async (texto, { obligatorio = false } = {}) => {
  for (;;) {
    process.stdout.write(texto);
    const { value, done } = await lineas.next();
    if (done) throw new Error("Se ha cerrado la entrada antes de terminar.");
    const respuesta = String(value).trim();
    if (respuesta || !obligatorio) return respuesta;
    console.log("  Este campo es obligatorio.");
  }
};

function leerFecha(texto) {
  const iso = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const esp = texto.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/);
  const [a, m, d] = iso ? [iso[1], iso[2], iso[3]] : esp ? [esp[3], esp[2], esp[1]] : [];
  if (!a) return null;
  const f = `${a}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  return Number.isNaN(new Date(`${f}T12:00:00`).getTime()) ? null : f;
}

try {
  const lista = JSON.parse(fs.readFileSync(JSON_RUTA, "utf8"));
  console.log("\nNueva aparición en medios (Ctrl+C para cancelar)\n");

  console.log("Tipo:  1) Televisión   2) Prensa   3) Podcast   4) Charla   5) Redes sociales");
  let tipo;
  while (!tipo) tipo = TIPOS[await preguntar("Elige 1-5: ")];

  const medio = await preguntar("Medio (p. ej. Hamaika Bilbao, Sud Ouest): ", { obligatorio: true });

  let fecha;
  while (!fecha) fecha = leerFecha(await preguntar("Fecha (20/12/2026 o 2026-12-20): ", { obligatorio: true }));

  const tituloEs = await preguntar("Título en castellano: ", { obligatorio: true });
  const tituloEu = await preguntar("  Título en euskera (Enter = igual): ");
  const tituloEn = await preguntar("  Título en inglés (Enter = igual): ");
  const resumenEs = await preguntar("Resumen en castellano (1-2 frases, Enter para omitir): ");
  const resumenEu = resumenEs ? await preguntar("  Resumen en euskera (Enter = igual): ") : "";
  const resumenEn = resumenEs ? await preguntar("  Resumen en inglés (Enter = igual): ") : "";
  const titular = await preguntar("Titular tal como salió publicado, sale en grande (Enter para omitir): ");
  const lengua = titular ? await preguntar("  ¿En qué idioma está? es, eu, fr… (Enter si es castellano): ") : "";
  const resalta = titular ? await preguntar("  Trozo del titular para subrayar, copiado igual (Enter para omitir): ") : "";
  const producto = await preguntar("¿Habla de un producto? gasolinera-plus, bide-plus… (Enter para omitir): ");
  const enlace = await preguntar("Enlace al artículo o vídeo (Enter para omitir): ");
  const destacado = (await preguntar("¿Destacarla como la principal aunque haya algo más reciente? (s/N): ")).toLowerCase() === "s";
  const foto = await preguntar("Ruta de la foto en tu ordenador (Enter para omitir): ");
  const credito = foto ? await preguntar("Crédito de la foto (p. ej. Foto: Nombre / Medio, Enter para omitir): ") : "";

  const entrada = { tipo, medio, fecha };
  entrada.titulo = { es: tituloEs, eu: tituloEu || tituloEs, en: tituloEn || tituloEs };
  if (resumenEs) entrada.resumen = { es: resumenEs, eu: resumenEu || resumenEs, en: resumenEn || resumenEs };
  if (titular) entrada.titular = titular;
  if (titular) entrada.lengua = lengua || "es";
  if (resalta) entrada.resalta = resalta;
  if (enlace) entrada.enlace = enlace;
  if (producto) entrada.producto = producto;
  if (destacado) entrada.destacado = true;

  if (foto) {
    const origen = foto.replace(/^["']|["']$/g, "");
    if (!fs.existsSync(origen)) throw new Error(`No encuentro la foto: ${origen}`);
    const nombre = `${fecha}-${medio}`.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const destino = `${nombre}${path.extname(origen).toLowerCase()}`;
    fs.mkdirSync(FOTOS, { recursive: true });
    fs.copyFileSync(origen, path.join(FOTOS, destino));
    entrada.imagen = `/img/medios/${destino}`;
    if (credito) entrada.credito = credito;
  }

  lista.unshift(entrada);
  fs.writeFileSync(JSON_RUTA, JSON.stringify(lista, null, 2) + "\n");
  console.log(`\nListo: "${tituloEs}" añadida. Se ordena sola por fecha.`);
  console.log("Para publicarla: git add -A && git commit -m \"Nueva aparición en medios\" && git push\n");
} catch (error) {
  console.error(`\nNo se ha guardado nada: ${error.message}`);
  process.exitCode = 1;
} finally {
  rl.close();
}
