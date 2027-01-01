import { useEffect, useLayoutEffect, useState } from "react";
import { Carta, Directas, esOpcion } from "../Carta";
import { T } from "../textos";

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

// «/contacto/#reunion», «#prensa»… abren la página con esa opción ya elegida
export function Contacto() {
  const [elegida, setElegida] = useState<string>();
  useLayout(() => {
    const mirar = () => {
      const id = window.location.hash.slice(1);
      if (esOpcion(id)) {
        setElegida(id);
      }
    };
    mirar();
    window.addEventListener("hashchange", mirar);
    return () => window.removeEventListener("hashchange", mirar);
  }, []);
  return (
    <main className="pag contacto">
      <h1>{T.contacto.titulo}</h1>
      <div className="escribe"><Carta key={elegida} elegida={elegida} /><Directas /></div>
    </main>
  );
}
