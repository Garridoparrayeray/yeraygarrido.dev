import { useEffect, useState } from "react";
import { loc } from "./idioma";
import type { Proyecto } from "./proyectos";
import { T } from "./textos";

// El próximo autobús de verdad, con el GPS de Bide+
type Salida = { lineCode: string; headsign: string; etaMinutes: number; scheduledTime: string; status: string };

export function Directo({ de }: { de: NonNullable<Proyecto["directo"]> }) {
  const [texto, setTexto] = useState(T.directo.consultando);
  useEffect(() => {
    let activo = true;
    const pedir = () =>
      fetch(`/bide-api/stops/${de.parada}/departures?limit=6`)
        .then((respuesta) => {
          if (!respuesta.ok) {
            throw new Error(String(respuesta.status));
          }
          return respuesta.json();
        })
        .then((datos: { departures?: Salida[] }) => {
          const proxima = (datos.departures || []).find((salida) => salida.lineCode === de.linea && salida.status !== "likely_departed");
          if (!activo) {
            return;
          }
          if (!proxima) {
            setTexto(loc(de.nada));
            return;
          }
          let cuando = T.directo.minutos(proxima.etaMinutes);
          if (proxima.etaMinutes <= 0) {
            cuando = T.directo.llegando;
          }
          if (proxima.etaMinutes > 90) {
            cuando = T.directo.aLas(proxima.scheduledTime);
          }
          setTexto(`${T.directo.hacia(proxima.lineCode, proxima.headsign)}, ${cuando}`);
        })
        .catch(() => activo && setTexto(loc(de.nada)));
    pedir();
    const reloj = window.setInterval(pedir, 60000);
    return () => {
      activo = false;
      window.clearInterval(reloj);
    };
  }, [de]);
  return (
    <p className="directo" aria-live="polite">
      <span>{loc(de.titulo)}</span>
      <strong>{texto}</strong>
    </p>
  );
}
