import type { CSSProperties } from "react";
import MEDIDAS from "virtual:medidas";

// El tamaño real de cada foto de src/data: [ancho, alto]
export const medida = (src: string) => MEDIDAS[src] || [];

// La forma de la foto para el CSS («--f»: ancho entre alto), así su hueco es el suyo y no se recorta
export const forma = (src = "", nombre = "--f") => {
  const [ancho, alto] = medida(src);
  if (!ancho || !alto) {
    return undefined;
  }
  return { [nombre]: (ancho / alto).toFixed(3) } as CSSProperties;
};
