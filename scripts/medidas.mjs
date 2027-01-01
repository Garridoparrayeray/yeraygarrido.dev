// El tamaño real de cada foto que se nombra en src/data, leído de su cabecera. Con él la web le da su forma y no la recorta.
import fs from "node:fs";
import path from "node:path";

const jpeg = (b) => {
  for (let i = 2; i < b.length; i += 2 + b.readUInt16BE(i + 2)) {
    const marca = b[i + 1];
    if (marca >= 0xc0 && marca <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marca)) {
      return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
  }
  return null;
};

const webp = (b) => {
  const tipo = b.toString("latin1", 12, 16);
  if (tipo === "VP8X") {
    return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  }
  if (tipo === "VP8L") {
    const n = b.readUInt32LE(21);
    return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)];
  }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
};

export const medir = (archivo) => {
  const b = fs.readFileSync(archivo);
  if (b.toString("latin1", 8, 12) === "WEBP") {
    return webp(b);
  }
  if (b.toString("latin1", 1, 4) === "PNG") {
    return [b.readUInt32BE(16), b.readUInt32BE(20)];
  }
  return jpeg(b);
};

const jsons = (carpeta) => fs.readdirSync(carpeta, { recursive: true }).filter((f) => f.endsWith(".json")).map((f) => path.join(carpeta, f));

export const medidas = (raiz) => {
  const datos = jsons(path.join(raiz, "src/data"));
  const fotos = new Set(datos.flatMap((archivo) => fs.readFileSync(archivo, "utf8").match(/\/img\/[^"]+\.(?:webp|png|jpe?g)/g) || []));
  const pares = [...fotos].sort().map((foto) => [foto, path.join(raiz, "public", foto)]).filter(([, archivo]) => fs.existsSync(archivo)).map(([foto, archivo]) => [foto, medir(archivo)]);
  return { datos, tabla: Object.fromEntries(pares.filter(([, medida]) => medida)) };
};
