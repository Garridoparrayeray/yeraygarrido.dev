import { useEffect, useRef, useState, type PointerEvent as Puntero } from "react";
import { flushSync } from "react-dom";
import { useAtras } from "./atras";
import { T } from "./textos";

// Las fotos se abren a pantalla completa al tocarlas: crecen desde su sitio y se pasan con el dedo o con las flechas.
// Se abre cualquier imagen con data-ver; las que comparten data-grupo se recorren seguidas.
type Abierta = { src: string; alt: string; el: HTMLElement };

const SALE = "cubic-bezier(.2, .8, .2, 1)";
const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// De la foto recortada en la página a la foto entera en pantalla
const desde = (chica: DOMRect, grande: DOMRect) => {
  const escala = Math.max(chica.width / grande.width, chica.height / grande.height);
  const x = chica.left + chica.width / 2 - (grande.left + grande.width / 2);
  const y = chica.top + chica.height / 2 - (grande.top + grande.height / 2);
  const lados = Math.max(0, (grande.width - chica.width / escala) / 2);
  const altos = Math.max(0, (grande.height - chica.height / escala) / 2);
  return { transform: `translate(${x}px, ${y}px) scale(${escala})`, clipPath: `inset(${altos}px ${lados}px)` };
};
const entera = { transform: "none", clipPath: "inset(0px 0px)" };

export function Visor() {
  const caja = useRef<HTMLDialogElement>(null);
  const foto = useRef<HTMLImageElement>(null);
  const [fotos, setFotos] = useState<Abierta[]>([]);
  const [cual, setCual] = useState(0);
  const [abierto, setAbierto] = useState(false);
  const toque = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const abrir = async (el: HTMLElement) => {
      const dialogo = caja.current;
      if (!dialogo || dialogo.open) {
        return;
      }
      const grupo = el.closest("[data-grupo]");
      let lista = [el];
      if (grupo) {
        lista = [...grupo.querySelectorAll<HTMLElement>("[data-ver]")].filter((otra) => otra.offsetWidth > 0);
      }
      flushSync(() => {
        setFotos(lista.map((otra) => ({ src: otra.getAttribute("src") || "", alt: otra.getAttribute("alt") || "", el: otra })));
        setCual(lista.indexOf(el));
      });
      dialogo.showModal();
      setAbierto(true);
      const img = foto.current;
      if (!img || quieto()) {
        return;
      }
      await img.decode().catch(() => undefined);
      el.style.visibility = "hidden";
      const crece = img.animate([desde(el.getBoundingClientRect(), img.getBoundingClientRect()), entera], { duration: 520, easing: SALE });
      await crece.finished.catch(() => undefined);
      el.style.visibility = "";
    };
    const alPulsar = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLElement>("[data-ver]");
      if (el && e.button === 0) {
        abrir(el);
      }
    };
    const alTeclear = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if ((e.key === "Enter" || e.key === " ") && el.matches("[data-ver]")) {
        e.preventDefault();
        abrir(el);
      }
    };
    document.addEventListener("click", alPulsar);
    document.addEventListener("keydown", alTeclear);
    return () => {
      document.removeEventListener("click", alPulsar);
      document.removeEventListener("keydown", alTeclear);
    };
  }, []);

  // Las de al lado, listas antes de pasar
  useEffect(() => {
    [cual - 1, cual + 1].forEach((i) => {
      if (fotos[i]) {
        new Image().src = fotos[i].src;
      }
    });
  }, [cual, fotos]);

  const pasar = (cuanto: number) => {
    const otra = cual + cuanto;
    if (!fotos[otra]) {
      return;
    }
    setCual(otra);
    if (foto.current && !quieto()) {
      foto.current.animate([{ transform: `translateX(${cuanto * 60}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: SALE });
    }
  };
  const cerrar = async () => {
    const dialogo = caja.current;
    const img = foto.current;
    const actual = fotos[cual];
    if (!dialogo || !dialogo.open) {
      return;
    }
    if (img && actual && !quieto()) {
      const sitio = actual.el.getBoundingClientRect();
      dialogo.classList.add("sale");
      let fin: Keyframe = { opacity: 0, transform: "scale(.94)" };
      if (sitio.width > 0 && sitio.bottom > 0 && sitio.top < window.innerHeight && sitio.right > 0 && sitio.left < window.innerWidth) {
        fin = desde(sitio, img.getBoundingClientRect());
      }
      await img.animate([entera, fin], { duration: 340, easing: "cubic-bezier(.5, 0, .2, 1)", fill: "forwards" }).finished.catch(() => undefined);
      dialogo.classList.remove("sale");
      img.getAnimations().forEach((a) => a.cancel());
    }
    dialogo.close();
    setAbierto(false);
  };
  useAtras(abierto, cerrar);

  const coger = (e: Puntero) => {
    toque.current = { x: e.clientX, y: e.clientY };
  };
  const soltar = (e: Puntero) => {
    const inicio = toque.current;
    toque.current = null;
    if (!inicio) {
      return;
    }
    const dx = e.clientX - inicio.x;
    const dy = e.clientY - inicio.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      pasar(-Math.sign(dx));
      return;
    }
    if (dy > 70) {
      cerrar();
      return;
    }
    if (Math.hypot(dx, dy) < 8 && e.target !== foto.current) {
      cerrar();
    }
  };
  const actual = fotos[cual];
  return (
    <dialog
      ref={caja}
      className="visor"
      aria-label={T.visor.titulo}
      onCancel={(e) => {
        e.preventDefault();
        cerrar();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          pasar(1);
        }
        if (e.key === "ArrowLeft") {
          pasar(-1);
        }
      }}
    >
      <div className="visor-foto" onPointerDown={coger} onPointerUp={soltar} onPointerCancel={() => { toque.current = null; }}>
        {actual && <img ref={foto} src={actual.src} alt={actual.alt} draggable={false} />}
      </div>
      <p aria-live="polite">{actual && actual.alt}</p>
      <div className="visor-mandos">
        {fotos.length > 1 && (
          <>
            <button type="button" aria-label={T.visor.anterior} disabled={cual === 0} onClick={() => pasar(-1)}>←</button>
            <span>{cual + 1} / {fotos.length}</span>
            <button type="button" aria-label={T.visor.siguiente} disabled={cual === fotos.length - 1} onClick={() => pasar(1)}>→</button>
          </>
        )}
        <button type="button" onClick={cerrar}>{T.menu.cerrar}</button>
      </div>
    </dialog>
  );
}
