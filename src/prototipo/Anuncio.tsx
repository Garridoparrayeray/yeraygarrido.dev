import { useEffect, useState } from "react";
import datos from "../data/anuncio.json";
import { PIEZAS_PLUSA } from "./historia";
import { IDIOMA } from "./textos";

// Aviso discreto abajo a la izquierda. Se configura en src/data/anuncio.json
// ("activo": false lo apaga; "hasta" lo retira solo; cambiar "id" lo vuelve a mostrar a quien lo cerró).
// Sale una vez al pasar la portada, se esconde solo a los 12 s y con la × no vuelve a salir.
const SEGUNDOS_VISIBLE = 12;
const CLAVE = `anuncio-${datos.id}`;

const leer = (almacen: "localStorage" | "sessionStorage") => {
  try {
    return Boolean(window[almacen].getItem(CLAVE));
  } catch {
    return false;
  }
};

const guardar = (almacen: "localStorage" | "sessionStorage") => {
  try {
    window[almacen].setItem(CLAVE, "1");
  } catch {
    // Da igual si no se puede recordar.
  }
};

export function Anuncio() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!datos.activo || new Date() > new Date(`${datos.hasta}T23:59:59`) || leer("localStorage") || leer("sessionStorage")) {
      return;
    }
    let temporizador = 0;
    let mostrado = false;
    const alMover = () => {
      // La portada ya enseña Gasolinera+: el aviso espera a que empiece la historia
      const historia = document.getElementById("parada-1");
      if (mostrado || !historia || historia.getBoundingClientRect().top > window.innerHeight * 0.2) {
        return;
      }
      mostrado = true;
      setVisible(true);
      temporizador = window.setTimeout(() => {
        setVisible(false);
        guardar("sessionStorage");
      }, SEGUNDOS_VISIBLE * 1000);
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    return () => {
      window.removeEventListener("scroll", alMover);
      window.clearTimeout(temporizador);
    };
  }, []);

  const cerrar = () => {
    setVisible(false);
    guardar("localStorage");
  };

  if (!datos.activo) {
    return null;
  }
  return (
    <aside className={`tr-anuncio${visible ? " visible" : ""}`} aria-hidden={!visible} role="note">
      <svg className="tr-anuncio-logo" viewBox="-240 -240 480 480" aria-hidden="true">
        <g transform="rotate(-8)">
          {PIEZAS_PLUSA.map((pieza) => (
            <rect key={pieza.clave} x={pieza.x} y={pieza.y} width={pieza.w} height={pieza.h} rx="18" fill={pieza.clave === "energia" ? pieza.color : "rgba(245, 243, 238, 0.26)"} />
          ))}
        </g>
      </svg>
      <p>{datos.texto[IDIOMA]}</p>
      <a href={datos.enlace} target="_blank" rel="noopener noreferrer" tabIndex={visible ? 0 : -1}>{datos.boton[IDIOMA]} ↗</a>
      <button type="button" onClick={cerrar} aria-label="Cerrar" tabIndex={visible ? 0 : -1}>×</button>
    </aside>
  );
}
