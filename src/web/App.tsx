import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { IDIOMA, IDIOMAS, NOMBRES_IDIOMA, claveDe, esProyecto, ruta, type Clave } from "./rutas";
import { T } from "./textos";
import { cabecera } from "./cabeceras";
import { arrancar, quieto, telon } from "./motor";
import { LETRAS, Pie, Punto } from "./piezas";
import { COLORES } from "./punto";
import { Visor } from "./Visor";
import { Contacto, Ficha, Inicio, Investigacion, Legal, Medios, Proyectos, Recorrido, Servicios, SobreMi } from "./paginas";

const MENU: [Clave, string][] = [
  ["proyectos", T.secciones.proyectos[0]],
  ["recorrido", T.secciones.recorrido[0]],
  ["medios", T.secciones.medios[0]],
  ["sobre-mi", T.secciones["sobre-mi"][0]],
  ["contacto", T.menu.contacto],
];

function Pagina({ clave }: { clave: Clave }) {
  if (esProyecto(clave)) {
    return <Ficha key={clave} clave={clave} />;
  }
  const paginas = { inicio: Inicio, proyectos: Proyectos, recorrido: Recorrido, medios: Medios, investigacion: Investigacion, servicios: Servicios, "sobre-mi": SobreMi, contacto: Contacto, legal: Legal };
  const Elegida = paginas[clave];
  return <Elegida />;
}

/* ---------- Modo claro y oscuro: sigue al del dispositivo hasta que alguien lo cambia ---------- */

type Tema = "claro" | "oscuro";
const ponerTema = (tema: Tema) => {
  document.documentElement.dataset.tema = tema;
  const color = document.querySelector('meta[name="theme-color"]');
  if (color) {
    color.setAttribute("content", { claro: "#f5f3ee", oscuro: "#0a0a0c" }[tema]);
  }
};
const guardado = () => {
  try {
    return localStorage.getItem("tema") || "";
  } catch {
    return "";
  }
};

function BotonTema() {
  const [tema, setTema] = useState<Tema>("claro");
  useEffect(() => {
    const inicial = document.documentElement.dataset.tema;
    if (inicial === "oscuro") {
      setTema("oscuro");
    }
    const sistema = window.matchMedia("(prefers-color-scheme: dark)");
    const alCambiar = () => {
      if (guardado()) {
        return;
      }
      let nuevo: Tema = "claro";
      if (sistema.matches) {
        nuevo = "oscuro";
      }
      ponerTema(nuevo);
      setTema(nuevo);
    };
    sistema.addEventListener("change", alCambiar);
    return () => sistema.removeEventListener("change", alCambiar);
  }, []);
  const cambiar = async (boton: HTMLElement) => {
    let nuevo: Tema = "oscuro";
    if (tema === "oscuro") {
      nuevo = "claro";
    }
    try {
      localStorage.setItem("tema", nuevo);
    } catch {
      // Sin memoria en el navegador, el cambio dura lo que dure la visita
    }
    const aplicar = () => {
      ponerTema(nuevo);
      flushSync(() => setTema(nuevo));
    };
    if (quieto() || !document.startViewTransition) {
      aplicar();
      return;
    }
    const b = boton.getBoundingClientRect();
    const x = b.left + b.width / 2;
    const y = b.top + b.height / 2;
    const R = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    await document.startViewTransition(aplicar).ready;
    document.documentElement.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 700, easing: "cubic-bezier(.6,0,.2,1)", pseudoElement: "::view-transition-new(root)" });
  };
  return <button id="tema" type="button" aria-label={{ claro: T.menu.oscuro, oscuro: T.menu.claro }[tema]} onClick={(e) => cambiar(e.currentTarget)} />;
}

export default function App({ inicial }: { inicial: Clave }) {
  const [clave, setClave] = useState<Clave>(inicial);
  const [abierto, setAbierto] = useState(false);
  const motor = useRef<ReturnType<typeof arrancar> | null>(null);

  // Lo que se mueve
  useEffect(() => {
    const nuevo = arrancar();
    nuevo.preparar();
    nuevo.saludar(300);
    motor.current = nuevo;
    return () => nuevo.parar();
  }, []);

  // Cambiar de página sin recargar, con el punto del logo de telón
  useEffect(() => {
    let actual = inicial;
    let ocupado = false;
    let visita = 0;
    const alturas = new Map<number, number>();
    window.history.scrollRestoration = "manual";
    window.history.replaceState({ visita }, "");
    const ir = async (destino: Clave, x: number, y: number, altura: number, antes: () => void) => {
      if (ocupado) {
        return;
      }
      ocupado = true;
      const cambiar = () => {
        antes();
        actual = destino;
        flushSync(() => {
          setClave(destino);
          setAbierto(false);
        });
        const datos = cabecera(destino);
        document.title = datos.titulo;
        window.scrollTo({ top: altura, behavior: "instant" });
        const ancla = document.getElementById(window.location.hash.slice(1));
        if (ancla && altura === 0) {
          ancla.scrollIntoView();
        }
        if (motor.current) {
          motor.current.esconderFoto();
          motor.current.preparar();
        }
        const principal = document.querySelector<HTMLElement>("main");
        if (principal) {
          principal.tabIndex = -1;
          principal.focus({ preventScroll: true });
        }
        ocupado = false; // desde aquí ya se puede volver a tocar
      };
      if (quieto()) {
        cambiar();
      } else {
        const entero = await telon(x, y, COLORES[destino] || "", cambiar);
        if (entero && motor.current) {
          motor.current.saludar(0);
        }
      }
      // Si se ha pulsado «atrás» mientras tanto, se va a lo que diga la dirección
      const ahora = claveDe(window.location.pathname);
      if (ahora && ahora !== actual) {
        ir(ahora, window.innerWidth / 2, window.innerHeight / 2, 0, () => undefined);
      }
    };
    const alPulsar = (e: MouseEvent) => {
      const enlace = (e.target as Element).closest("a");
      if (!enlace || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || enlace.target || enlace.origin !== window.location.origin) {
        return;
      }
      const destino = claveDe(enlace.pathname);
      // Un ancla de la propia página la resuelve el navegador
      if (!destino || (destino === actual && enlace.hash)) {
        return;
      }
      e.preventDefault();
      if (destino === actual) {
        setAbierto(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const caja = enlace.getBoundingClientRect();
      const x = e.clientX || caja.left + caja.width / 2;
      const y = e.clientY || caja.top + caja.height / 2;
      const href = enlace.href;
      ir(destino, x, y, 0, () => {
        alturas.set(visita, window.scrollY);
        visita += 1;
        window.history.pushState({ visita }, "", href);
      });
    };
    const alVolver = (e: PopStateEvent) => {
      const destino = claveDe(window.location.pathname);
      if (!destino || destino === actual) {
        return;
      }
      alturas.set(visita, window.scrollY);
      visita = (e.state as { visita?: number } | null)?.visita || 0;
      ir(destino, window.innerWidth / 2, window.innerHeight / 2, alturas.get(visita) || 0, () => undefined);
    };
    const alSalir = () => {
      window.history.scrollRestoration = "auto";
    };
    document.addEventListener("click", alPulsar);
    window.addEventListener("popstate", alVolver);
    window.addEventListener("pagehide", alSalir);
    return () => {
      document.removeEventListener("click", alPulsar);
      window.removeEventListener("popstate", alVolver);
      window.removeEventListener("pagehide", alSalir);
    };
  }, [inicial]);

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

  const dentro = clave !== "inicio";
  const actualMenu = (opcion: Clave) => {
    if (opcion === clave || (opcion === "proyectos" && esProyecto(clave))) {
      return "page" as const;
    }
    return undefined;
  };
  return (
    <>
      <header id="cabecera" className={{ true: "barra", false: "" }[String(dentro) as "true" | "false"]} data-abierto={abierto}>
        <a id="marca" className={{ true: "on", false: "" }[String(dentro) as "true" | "false"]} href={ruta("inicio")} aria-label={`YG. ${T.menu.inicio}`}>
          <svg viewBox="-87.8 -859.8 2196.3 969.7"><path fill="currentColor" d={LETRAS} /><Punto plusa /></svg>
        </a>
        <button id="menu" type="button" aria-expanded={abierto} aria-controls="secciones" onClick={() => setAbierto(!abierto)}>{abierto ? T.menu.cerrar : T.menu.abrir}</button>
        <nav id="secciones" aria-label={T.menu.principal}>
          {MENU.map(([opcion, nombre]) => <a key={opcion} href={ruta(opcion)} aria-current={actualMenu(opcion)}>{nombre}</a>)}
          <span className="idiomas" role="group" aria-label={T.menu.idioma}>
            {IDIOMAS.filter((codigo) => codigo !== IDIOMA).map((codigo) => <a key={codigo} href={ruta(clave, codigo)} hrefLang={codigo} lang={codigo} title={NOMBRES_IDIOMA[codigo]} aria-label={NOMBRES_IDIOMA[codigo]}>{codigo.toUpperCase()}</a>)}
          </span>
        </nav>
        <BotonTema />
      </header>
      <Pagina clave={clave} />
      <Pie />
      <Visor />
      <div className="telon" aria-hidden="true" />
      <div className="asoma" aria-hidden="true"><img alt="" /></div>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
