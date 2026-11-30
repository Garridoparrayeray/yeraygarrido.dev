import { useEffect, useRef } from "react";

// Agenda de reuniones servida por Plusa (plusa.es/portal → Agenda → yeraygarrido-dev).
const PLUSA_API = "https://plusa.es";
const WIDGET_SRC = `${PLUSA_API}/assets/js/plusa-calendar-widget.js`;

/**
 * El widget solo monta los <div data-plusa-calendar> que existen cuando se ejecuta,
 * así que se crea el div a mano y se carga el módulo cuando la sección está cerca.
 * Al cambiar de idioma se crea un div nuevo y se vuelve a llamar a mountAll().
 */
export default function PlusaCalendar({ locale }: { locale: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const mount = document.createElement("div");
        mount.dataset.plusaCalendar = "yeraygarrido-dev";
        mount.dataset.locale = locale;
        mount.dataset.api = PLUSA_API;
        host.replaceChildren(mount);

        import(/* @vite-ignore */ WIDGET_SRC)
          .then((widget) => widget.mountAll?.())
          .catch(() => {});
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, [locale]);

  return <div ref={hostRef} id="plusa-calendar" />;
}
