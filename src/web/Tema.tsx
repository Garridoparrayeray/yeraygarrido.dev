import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { quieto } from "./motor";
import { T } from "./textos";

// Modo claro y oscuro: sigue al del dispositivo hasta que alguien lo cambia
type Tema = "claro" | "oscuro";
const ponerTema = (tema: Tema) => {
  document.documentElement.dataset.tema = tema;
  // La barra del navegador, del color del fondo
  const papel = getComputedStyle(document.documentElement).getPropertyValue("--papel");
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", papel);
};
const guardado = () => {
  try {
    return localStorage.getItem("tema") || "";
  } catch {
    return "";
  }
};

export function BotonTema() {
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
