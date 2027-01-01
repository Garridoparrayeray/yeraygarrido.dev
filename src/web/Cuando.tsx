import { useEffect, useState } from "react";
import { loc } from "./idioma";
import { formatearFecha, type Aparicion } from "./medios";
import { T } from "./textos";

// El día de la emisión dice «Hoy», y la víspera «Mañana». Si no hay día cerrado, lo que ponga «cuando» en medios.json.
// Se calcula en el navegador de quien mira.
export function Cuando({ item }: { item: Aparicion }) {
  const { fecha, cuando } = item;
  const escrita = loc(cuando?.texto) || formatearFecha(fecha);
  const [texto, setTexto] = useState(escrita);
  useEffect(() => {
    const ahora = new Date();
    if (cuando) {
      if (ahora.getTime() > new Date(`${cuando.hasta}T23:59:59`).getTime()) {
        setTexto(loc(cuando.luego));
      }
      return;
    }
    const dias = Math.round((new Date(`${fecha}T12:00:00`).getTime() - new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate(), 12).getTime()) / 86400000);
    if (dias === 0) {
      setTexto(`${T.medios.hoy}, ${escrita}`);
    }
    if (dias === 1) {
      setTexto(`${T.medios.manana}, ${escrita}`);
    }
  }, [fecha, cuando, escrita]);
  return <>{texto}</>;
}
