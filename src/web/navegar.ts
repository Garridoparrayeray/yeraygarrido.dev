import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { hayAlgoEncima } from "./atras";
import { cabecera } from "./cabeceras";
import { arrancar, quieto, telon } from "./motor";
import { proyecto } from "./proyectos";
import { claveDe } from "./rutas";

// Qué página se ve. Los enlaces de la casa cambian de una a otra sin recargar; «alCambiar» avisa para cerrar el menú.
export function useNavegacion(inicial: string, alCambiar: () => void) {
  const [clave, setClave] = useState(inicial);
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
    const ir = async (destino: string, x: number, y: number, altura: number, antes: () => void) => {
      if (ocupado) {
        return;
      }
      ocupado = true;
      const cambiar = () => {
        antes();
        actual = destino;
        flushSync(() => {
          setClave(destino);
          alCambiar();
        });
        const datos = cabecera(destino);
        document.title = datos.titulo;
        window.scrollTo({ top: altura, behavior: "instant" });
        const ancla = document.getElementById(window.location.hash.slice(1));
        if (ancla && altura === 0) {
          ancla.scrollIntoView();
        }
        if (motor.current) {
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
        const entero = await telon(x, y, proyecto(destino)?.punto || "", cambiar);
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
        alCambiar();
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
        // Desde el menú, la página nueva ocupa el paso del propio menú
        if (hayAlgoEncima()) {
          window.history.replaceState({ visita }, "", href);
          return;
        }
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
  }, [inicial, alCambiar]);

  return clave;
}
