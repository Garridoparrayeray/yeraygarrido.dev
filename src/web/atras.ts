import { useEffect, useRef } from "react";

// El botón «atrás» del móvil cierra lo que esté abierto encima de la página (una foto, el menú) en vez de sacarte de ella
export const hayAlgoEncima = () => Boolean((window.history.state as { encima?: boolean } | null)?.encima);

export function useAtras(abierto: boolean, cerrar: () => void) {
  const ultimo = useRef(cerrar);
  ultimo.current = cerrar;
  useEffect(() => {
    if (!abierto) {
      return undefined;
    }
    window.history.pushState({ ...window.history.state, encima: true }, "");
    const alVolver = () => ultimo.current();
    window.addEventListener("popstate", alVolver);
    return () => {
      window.removeEventListener("popstate", alVolver);
      // Cerrado de otra forma: se quita su paso del historial
      if (hayAlgoEncima()) {
        window.history.back();
      }
    };
  }, [abierto]);
}
