import { useCallback, useEffect, useState } from "react";
import { useAtras } from "./atras";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { IDIOMA, IDIOMAS, loc } from "./idioma";
import { LETRAS, Punto } from "./logo";
import { useNavegacion } from "./navegar";
import { COMPONENTES, Ficha } from "./paginas";
import { Pie } from "./piezas";
import { proyecto } from "./proyectos";
import { PAGINAS, pagina, ruta } from "./rutas";
import { BotonTema } from "./Tema";
import { T } from "./textos";
import { Visor } from "./Visor";

const MENU = PAGINAS.filter((opcion) => opcion.menu);

export default function App({ inicial }: { inicial: string }) {
  const [abierto, setAbierto] = useState(false);
  const cerrar = useCallback(() => setAbierto(false), []);
  const clave = useNavegacion(inicial, cerrar);
  useAtras(abierto, cerrar);

  // Con el menú del móvil abierto, la página de debajo no se mueve y Escape lo cierra
  useEffect(() => {
    document.documentElement.classList.toggle("parado", abierto);
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
      }
    };
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  }, [abierto]);

  const p = proyecto(clave);
  const Pagina = COMPONENTES[clave];
  // Fuera de la portada, la cabecera lleva su fondo y su logo desde el principio
  let barra = "barra";
  let marca = "on";
  if (clave === "inicio") {
    barra = "";
    marca = "";
  }
  const actual = (opcion: string) => {
    if (opcion === clave || (opcion === "proyectos" && p)) {
      return "page" as const;
    }
    return undefined;
  };
  return (
    <>
      <header id="cabecera" className={barra} data-abierto={abierto}>
        <a id="marca" className={marca} href={ruta("inicio")} aria-label={`YG. ${loc(pagina("inicio").nombre)}`}>
          <svg viewBox="-87.8 -859.8 2196.3 969.7"><path fill="currentColor" d={LETRAS} /><Punto familia /></svg>
        </a>
        <button id="menu" type="button" aria-expanded={abierto} aria-controls="secciones" onClick={() => setAbierto(!abierto)}>{abierto ? T.menu.cerrar : T.menu.abrir}</button>
        <nav id="secciones" aria-label={T.menu.principal}>
          {MENU.map((opcion) => <a key={opcion.clave} href={ruta(opcion.clave)} aria-current={actual(opcion.clave)}>{loc(opcion.nombre)}</a>)}
          <span className="idiomas" role="group" aria-label={T.menu.idioma}>
            {IDIOMAS.filter(({ codigo }) => codigo !== IDIOMA).map(({ codigo, nombre }) => <a key={codigo} href={ruta(clave, codigo)} hrefLang={codigo} lang={codigo} title={nombre} aria-label={nombre}>{codigo.toUpperCase()}</a>)}
          </span>
        </nav>
        <BotonTema />
      </header>
      {p && <Ficha key={clave} p={p} />}
      {Pagina && <Pagina />}
      <Pie />
      <Visor />
      <div className="telon" aria-hidden="true" />
      <Analytics />
      <SpeedInsights />
    </>
  );
}
