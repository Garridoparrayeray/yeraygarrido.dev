// Lo que los guiones y Vite necesitan saber de la web, leído de src/data. Aquí no se escribe ninguna página a mano.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DATOS = path.join(RAIZ, "src", "data");
export const leer = (archivo) => JSON.parse(fs.readFileSync(path.join(DATOS, archivo), "utf8"));

export const SITIO = leer("sitio.json");
export const IDIOMAS = SITIO.idiomas.map(({ codigo }) => codigo);
export const PAGINAS = leer("paginas.json");
export const PROYECTOS = fs
  .readdirSync(path.join(DATOS, "proyectos"))
  .filter((archivo) => archivo.endsWith(".json"))
  .map((archivo) => ({ ...leer(`proyectos/${archivo}`), clave: archivo.replace(/\.json$/, "") }))
  .sort((a, b) => a.orden - b.orden);

// «/», «/eu/», «/medios/», «/eu/medios/»…
export const ruta = (clave, idioma = IDIOMAS[0]) => {
  const partes = [idioma, clave].filter((parte) => parte !== IDIOMAS[0] && parte !== "inicio");
  return ["", ...partes, ""].join("/");
};
export const CLAVES = [...PAGINAS, ...PROYECTOS].map(({ clave }) => clave);
