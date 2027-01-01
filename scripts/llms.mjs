// public/llms.txt: la web contada en un solo texto, para los asistentes de IA. Sale de src/data, en inglés.
import { IDIOMAS, PROYECTOS, SITIO, leer, ruta } from "./sitio.mjs";
import { textoEn } from "./esquema.mjs";

const t = textoEn("en");
const enlace = (clave) => `${SITIO.url}${ruta(clave, "en")}`;

const proyecto = (p) => {
  const otros = (p.schema.alternateName || []).filter((nombre) => nombre !== p.nombre);
  const partes = [`- [${p.nombre}](${enlace(p.clave)}): ${t(p.lema)} ${t(p.que)}`];
  if (p.cifras) {
    partes.push(`${p.cifras.map(({ valor, texto }) => `${t(valor)} ${t(texto)}`).join("; ")}.`);
  }
  if (p.hace) {
    partes.push(`What it does: ${p.hace.map(({ titulo }) => t(titulo).toLowerCase()).join("; ")}.`);
  }
  if (otros.length > 0) {
    partes.push(`Also written ${[p.schema.name, ...otros].filter(Boolean).join(", ")}.`);
  }
  partes.push(p.enlaces.map(({ destino }) => destino.split("&referrer")[0]).join(" · "));
  return partes.join(" ");
};

export const llms = () => {
  const persona = leer("persona.json");
  const sobre = leer("sobre.json");
  const hitos = leer("recorrido.json");
  const prensa = leer("medios.json").filter(({ tipo }) => tipo !== "redes");
  const papeles = leer("papers.json");
  const investigacion = leer("investigacion.json");
  const grupo = (cual) => PROYECTOS.filter((p) => p.grupo === cual).map(proyecto).join("\n");
  return `# ${SITIO.nombre}

> ${t(persona.resumen)}

Speaks Spanish, Basque and English. Website in ${IDIOMAS.length} languages: ${IDIOMAS.map((idioma) => `${SITIO.url}${ruta("inicio", idioma)}`).join(" · ")}

## Products by Yeray Garrido

${grupo("propio")}

## Work for others

${grupo("cliente")}

## Services

${leer("servicios.json").map(({ titulo, texto }) => `- ${t(titulo)}: ${t(texto)}`).join("\n")}
- [Contact or book a meeting](${enlace("contacto")}): ${SITIO.correo}

## Research (open access, Zenodo)

${t(investigacion.nota)} ${investigacion.barras.map(({ nombre, valor }) => `${t(nombre)}: ${valor}%`).join("; ")}.

${papeles.map((p) => `- [${t(p.title)}](${SITIO.url}/papers/${p.slug}/): ${t(p.tldr)} ${p.date}. DOI ${p.doi}.`).join("\n")}

## In the media

${prensa.map((item) => `- ${t(item.medio)}, ${item.fecha}: ${item.titular || t(item.titulo)}${item.enlace ? `. ${item.enlace}` : ""}`).join("\n")}

## Under way

${hitos.filter(({ estado }) => estado === "marcha").map((hito) => `- ${t(hito.titulo)}: ${t(hito.texto)} Not released yet.`).join("\n")}

## Background

${sobre.estudios.map(({ ano, texto }) => `- ${ano}: ${t(texto)}`).join("\n")}

## Profiles and structured data

${SITIO.redes.map((red) => `- ${red.nombre}: ${red.enlace}`).join("\n")}
- CV: ${SITIO.url}/cv.json · ${SITIO.url}/cv.xml · ${SITIO.url}/cv.txt · ${SITIO.url}${SITIO.cv.replace("{idioma}", "en")}
- Papers: ${SITIO.url}/papers/
- Sitemap: ${SITIO.url}/sitemap.xml
`;
};
