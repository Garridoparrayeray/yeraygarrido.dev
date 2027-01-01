import { useEffect, useState } from "react";
import type { App } from "./proyectos";

export type Uso = Record<App, { visitors: number; visits: number }>;

// Últimas cifras conocidas (1 de enero de 2027): solo se ven si no se puede preguntar a Plusa
export const USO_BASE: Uso = {
  "bide-plus": { visitors: 10501, visits: 21407 },
  "gasolinera-plus": { visitors: 1920, visits: 3864 },
};

// Al construir la web se guardan las cifras del momento en la propia página (scripts/prerender.mjs)
const inicial = (): Uso => (globalThis as { __USO__?: Uso }).__USO__ || USO_BASE;

let peticion: Promise<Uso> | null = null;

const pedir = () => {
  if (!peticion) {
    const apps = Object.keys(USO_BASE) as App[];
    peticion = Promise.all(
      apps.map((app) =>
        fetch(`/api/uso?app=${app}`)
          .then((respuesta) => {
            if (!respuesta.ok) {
              throw new Error(String(respuesta.status));
            }
            return respuesta.json();
          })
          .then((datos) => {
            if (!Number.isFinite(datos.visitors) || !Number.isFinite(datos.visits)) {
              throw new Error("sin cifras");
            }
            return [app, { visitors: datos.visitors, visits: datos.visits }] as const;
          })
          .catch(() => [app, inicial()[app]] as const),
      ),
    ).then((pares) => Object.fromEntries(pares) as Uso);
  }
  return peticion;
};

export const useUso = () => {
  const [uso, setUso] = useState<Uso>(inicial);
  useEffect(() => {
    let activo = true;
    pedir().then((nuevo) => {
      if (activo) {
        setUso(nuevo);
      }
    });
    return () => {
      activo = false;
    };
  }, []);
  return uso;
};

export const sumar = (uso: Uso, apps: App[], campo: "visitors" | "visits") => apps.reduce((total, app) => total + uso[app][campo], 0);
