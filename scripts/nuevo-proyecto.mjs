/**
 * Crea el archivo de un proyecto nuevo, listo para rellenar:  npm run proyecto -- pelotazo "Pelotazo"
 * La primera palabra es la dirección de su página (/pelotazo/). Después, `npm run revisar` dice qué falta.
 */
import fs from "node:fs";
import path from "node:path";
import { CLAVES, DATOS, IDIOMAS, PROYECTOS, SITIO } from "./sitio.mjs";

const [clave, nombre] = process.argv.slice(2);
if (!/^[a-z][a-z0-9-]*$/.test(clave || "") || !nombre) {
  console.error('Uso: npm run proyecto -- direccion "Nombre"   (la dirección, en minúsculas, sin espacios ni tildes)');
  process.exit(1);
}
if (CLAVES.includes(clave)) {
  console.error(`Ya hay una página con la dirección /${clave}/`);
  process.exit(1);
}
const texto = () => Object.fromEntries(IDIOMAS.map((idioma) => [idioma, ""]));
const ficha = {
  orden: Math.max(...PROYECTOS.map(({ orden }) => orden)) + 1,
  grupo: "propio",
  nombre,
  ano: String(new Date().getFullYear()),
  tipo: texto(),
  lema: texto(),
  que: texto(),
  enlaces: [{ tipo: "abrir", destino: "https://" }],
  punto: "#d5c6b1",
  fondo: "#d5c6b1",
  foto: `/img/web/${clave}.webp`,
  nace: [{ titulo: texto(), texto: texto() }],
  seo: { titulo: texto(), descripcion: texto() },
  schema: { "@type": "SoftwareApplication", "@id": `${SITIO.url}/${clave}/#app` },
};
const archivo = path.join(DATOS, "proyectos", `${clave}.json`);
fs.writeFileSync(archivo, `${JSON.stringify(ficha, null, 2)}\n`);
console.log(`Creado src/data/proyectos/${clave}.json. Rellénalo y pasa: npm run revisar`);
