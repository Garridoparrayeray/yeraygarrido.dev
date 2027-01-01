import { useEffect, useRef, useState, type ReactNode } from "react";
import { medida } from "./medida";
import { conMiles, loc } from "./idioma";
import type { Proyecto } from "./proyectos";
import { PAGINAS, pagina, ruta } from "./rutas";
import { CV, SITIO } from "./sitio";
import { T } from "./textos";

// Las piezas pequeñas que comparten todas las páginas

export function Foto({ src, alt = "", clase, ansiosa = false, ver = false }: { src: string; alt?: string; clase?: string; ansiosa?: boolean; ver?: boolean }) {
  // «ansiosa»: la que se ve nada más abrir la página, que se pide la primera
  let carga: "lazy" | "eager" = "lazy";
  let prisa: "high" | "auto" = "auto";
  if (ansiosa) {
    carga = "eager";
    prisa = "high";
  }
  // Con «ver», la foto se abre a pantalla completa al tocarla (Visor.tsx)
  let abre = {};
  if (ver) {
    abre = { "data-ver": "", role: "button", tabIndex: 0 };
  }
  const [ancho, alto] = medida(src);
  return <img src={src} alt={alt} width={ancho} height={alto} className={clase} loading={carga} fetchPriority={prisa} decoding="async" draggable={false} {...abre} />;
}

export function Enlace({ href, children, clase = "enl" }: { href: string; children: ReactNode; clase?: string }) {
  if (/^https?:|\.pdf$/.test(href)) {
    return <a className={clase} href={href} target="_blank" rel="noopener">{children}</a>;
  }
  return <a className={clase} href={href}>{children}</a>;
}

export const Enlaces = ({ children }: { children: ReactNode }) => <p className="enls">{children}</p>;

// Para probar un proyecto: el primer enlace va en botón y los demás, al lado
export const Acciones = ({ p, children }: { p: Proyecto; children?: ReactNode }) => (
  <Enlaces>
    {p.enlaces.map((enlace, i) => <Enlace key={enlace.destino} clase={["bt", "enl"][Math.min(i, 1)]} href={enlace.destino}>{textoEnlace(enlace, p.nombre)}</Enlace>)}
    {children}
  </Enlaces>
);

export const Movil = ({ src, alt = "", clase = "", ver = false, ansiosa = false }: { src: string; alt?: string; clase?: string; ver?: boolean; ansiosa?: boolean }) => (
  <div className={`movil ${clase}`}><Foto src={src} alt={alt} ver={ver} ansiosa={ansiosa} /></div>
);

// Las pantallas de una app. En el ordenador van tres a la vista; en el móvil se pasan con el dedo, con sus puntos debajo.
export function Carril({ fotos }: { fotos: { src: string; alt: string }[] }) {
  const tira = useRef<HTMLDivElement>(null);
  const [cual, setCual] = useState(0);
  const mirar = () => {
    const t = tira.current;
    if (!t) {
      return;
    }
    const centro = t.scrollLeft + t.clientWidth / 2;
    const lejos = [...t.children].map((hijo) => Math.abs((hijo as HTMLElement).offsetLeft + (hijo as HTMLElement).offsetWidth / 2 - centro));
    setCual(lejos.indexOf(Math.min(...lejos)));
  };
  const ir = (i: number) => {
    const t = tira.current;
    const hijo = t && (t.children[i] as HTMLElement);
    if (t && hijo) {
      t.scrollTo({ left: hijo.offsetLeft - (t.clientWidth - hijo.offsetWidth) / 2, behavior: "smooth" });
    }
  };
  return (
    <>
      <div className="carril" data-grupo="" ref={tira} onScroll={mirar}>{fotos.map(({ src, alt }, i) => <Movil key={src} src={src} clase={`c${i}`} alt={alt} ver ansiosa={i === 0} />)}</div>
      <div className="puntos">{fotos.map(({ src, alt }, i) => <button key={src} type="button" aria-label={alt} aria-current={i === cual} onClick={() => ir(i)} />)}</div>
    </>
  );
}

export const textoEnlace = (enlace: Proyecto["enlaces"][number], nombre: string) => {
  if (enlace.tipo === "abrir") {
    return `${T.ficha.abrir} ${nombre}`;
  }
  if (enlace.tipo === "visitar") {
    return `${T.ficha.visitar} ${enlace.destino.replace(/^https?:\/\/|\/$/g, "")}`;
  }
  if (enlace.tipo === "codigo") {
    return T.ficha.codigo;
  }
  return "Google Play";
};

// La cifra total sube desde cero la primera vez que se ve
export function Cuenta({ valor }: { valor: number }) {
  const caja = useRef<HTMLParagraphElement>(null);
  const [visto, setVisto] = useState(false);
  const [ahora, setAhora] = useState(valor);
  useEffect(() => {
    if (visto || !caja.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAhora(valor);
      return;
    }
    let marco = 0;
    const vigia = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((entrada) => entrada.isIntersecting)) {
          return;
        }
        vigia.disconnect();
        const inicio = performance.now();
        const sube = (t: number) => {
          const k = Math.min(Math.max((t - inicio) / 1900, 0), 1);
          setAhora(valor * (1 - (1 - k) ** 4));
          if (k < 1) {
            marco = requestAnimationFrame(sube);
          } else {
            setVisto(true);
          }
        };
        marco = requestAnimationFrame(sube);
      },
      { threshold: 0.4 },
    );
    vigia.observe(caja.current);
    return () => {
      vigia.disconnect();
      cancelAnimationFrame(marco);
    };
  }, [valor, visto]);
  return (
    <p className="enorme" ref={caja}>
      <span className="sr">{conMiles(valor)}</span>
      <span aria-hidden="true">{conMiles(ahora)}</span>
    </p>
  );
}

// La llamada con la que termina una página
export const Nota = ({ titulo, texto, children }: { titulo: string; texto: string; children: ReactNode }) => (
  <div className="nota"><h2>{titulo}</h2><div><p className="entra">{texto}</p><Enlaces>{children}</Enlaces></div></div>
);

export function Pie() {
  const enlaces = [...SITIO.redes.map((red) => [red.nombre, red.enlace]), [T.sobre.cv, CV], ...SITIO.apoyo.map((sitio) => [loc(sitio.nombre), sitio.enlace])];
  return (
    <footer className="pieweb">
      <ul>{PAGINAS.filter(({ clave }) => clave !== "legal").map(({ clave, nombre }) => <li key={clave}><a href={ruta(clave)}>{loc(nombre)}</a></li>)}</ul>
      <ul className="redes" style={{ gridTemplateRows: `repeat(${Math.ceil(enlaces.length / 2)}, auto)` }}>{enlaces.map(([nombre, destino]) => <li key={destino}><Enlace clase="" href={destino}>{nombre}</Enlace></li>)}</ul>
      <p><span>© {__ANO__} {SITIO.nombre}</span><a href={ruta("legal")}>{loc(pagina("legal").nombre)}</a></p>
    </footer>
  );
}
