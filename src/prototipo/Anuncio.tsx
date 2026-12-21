import { useEffect, useState } from "react";
import datos from "../data/anuncio.json";
import { IDIOMA } from "./textos";

// Aviso discreto abajo a la izquierda. Se configura en src/data/anuncio.json
// ("activo": false lo apaga; "hasta" lo retira solo; cambiar "id" lo vuelve a mostrar a quien lo cerró).
const CLAVE = `anuncio-${datos.id}`;

export function Anuncio() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!datos.activo || new Date() > new Date(`${datos.hasta}T23:59:59`)) {
      return;
    }
    try {
      if (window.localStorage.getItem(CLAVE)) {
        return;
      }
    } catch {
      // Sin almacenamiento: se muestra igualmente.
    }
    const alMover = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    return () => window.removeEventListener("scroll", alMover);
  }, []);

  const cerrar = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(CLAVE, "1");
    } catch {
      // Da igual si no se puede recordar.
    }
  };

  if (!datos.activo) {
    return null;
  }
  return (
    <aside className={`tr-anuncio${visible ? " visible" : ""}`} aria-hidden={!visible} role="note">
      <span className="tr-anuncio-punto" aria-hidden="true" />
      <p>{datos.texto[IDIOMA]}</p>
      <a href={datos.enlace} target="_blank" rel="noopener noreferrer" tabIndex={visible ? 0 : -1}>{datos.boton[IDIOMA]} ↗</a>
      <button type="button" onClick={cerrar} aria-label="Cerrar" tabIndex={visible ? 0 : -1}>×</button>
    </aside>
  );
}
