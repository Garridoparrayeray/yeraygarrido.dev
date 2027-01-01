import { useEffect, useState } from "react";
import { APPS, type Proyecto } from "./proyectos";
import { SITIO } from "./sitio";

// Usuarios y visitas de los últimos 30 días de cada app, según el contador de Plusa
type Cifras = { visitors: number; visits: number };
export type Uso = Record<string, Cifras>;

// Las de su archivo solo se ven si no se puede preguntar a Plusa
const GUARDADAS: Uso = Object.fromEntries(APPS.map(({ app }) => [app!.id, { visitors: app!.visitors, visits: app!.visits }]));

// Al construir la web se guardan las cifras del momento en la propia página (scripts/prerender.mjs)
const inicial = (): Uso => ({ ...GUARDADAS, ...(globalThis as { __USO__?: Uso }).__USO__ });

let peticion: Promise<Uso> | null = null;

const leer = (direccion: string) =>
  fetch(direccion, { signal: AbortSignal.timeout(8000) })
    .then((respuesta) => {
      if (!respuesta.ok) {
        throw new Error(String(respuesta.status));
      }
      return respuesta.json();
    })
    .then(({ visitors, visits }: Cifras) => {
      if (!Number.isFinite(visitors) || !Number.isFinite(visits)) {
        throw new Error("sin cifras");
      }
      return { visitors, visits };
    });

const pedir = () => {
  if (!peticion) {
    peticion = Promise.all(
      Object.keys(GUARDADAS).map((app) =>
        // Primero la copia guardada en Vercel; si falla, Plusa directamente; y si no, lo que trae la página
        leer(`/api/uso?app=${app}`)
          .catch(() => leer(`${SITIO.plusa.api}/apps/${app}/uso`))
          .catch(() => inicial()[app])
          .then((cifras) => [app, cifras] as const),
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

export const sumar = (uso: Uso, campo: keyof Cifras) => Object.values(uso).reduce((total, cifras) => total + cifras[campo], 0);

// Las cifras de un proyecto: las de su app, las de todas si es la casa de la familia, o ninguna
export const usoDe = (uso: Uso, p: Proyecto): Cifras | null => {
  if (p.familia) {
    return { visitors: sumar(uso, "visitors"), visits: sumar(uso, "visits") };
  }
  if (p.app) {
    return uso[p.app.id];
  }
  return null;
};
