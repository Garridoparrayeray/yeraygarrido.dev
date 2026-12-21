import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IDIOMA, T } from "../textos";
import { Medicion, PieLegal } from "../piezas";
import { APARICIONES, ETIQUETAS_TIPO, formatearFecha, type TipoAparicion } from "../medios";
import { C, rutaInicio, rutaMedios } from "./casos";
import { Cabecera, Pie } from "./Caso";

gsap.registerPlugin(ScrollTrigger);

// Solo se ofrecen los tipos que de verdad hay, en el orden en que aparecen
const TIPOS: TipoAparicion[] = Array.from(new Set(APARICIONES.map((item) => item.tipo)));

export default function Medios() {
  const raiz = useRef<HTMLDivElement>(null);
  const [filtro, setFiltro] = useState<TipoAparicion | "todos">("todos");
  const visibles = APARICIONES.filter((item) => filtro === "todos" || item.tipo === filtro);

  useEffect(() => {
    const el = raiz.current;
    if (!el || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from(gsap.utils.toArray<HTMLElement>(".pr-cabeza > *", el), {
        autoAlpha: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="tr cs" ref={raiz}>
      <Cabecera volver={rutaInicio("#medios")} rutaIdioma={(codigo) => rutaMedios(codigo)} />
      <main className="cs-main">
        <header className="pr-cabeza">
          <h1 className="tr-titulo cs-titulo">{C.medios.titulo}</h1>
          <p className="tr-texto">{C.medios.entrada}</p>
        </header>
        {TIPOS.length > 1 && (
          <div className="md-filtros" role="group" aria-label={C.medios.filtro}>
            <button type="button" aria-pressed={filtro === "todos"} onClick={() => setFiltro("todos")}>{C.medios.todos}</button>
            {TIPOS.map((tipo) => (
              <button key={tipo} type="button" aria-pressed={filtro === tipo} onClick={() => setFiltro(tipo)}>{ETIQUETAS_TIPO[IDIOMA][tipo]}</button>
            ))}
          </div>
        )}
        <ul className="pr-lista">
          {visibles.map((item, posicion) => {
            let carga: "eager" | "lazy" = "lazy";
            if (posicion < 3) {
              carga = "eager";
            }
            return (
              <li key={item.id} className="pr-ficha">
                <a className="pr-enlace" href={item.enlace} target="_blank" rel="noopener noreferrer">
                  <span className="pr-imagen">
                    {item.imagen && <img src={item.imagen} alt="" loading={carga} decoding="async" />}
                    {!item.imagen && <span className="pr-sin-imagen">{item.medio}</span>}
                  </span>
                  <span className="pr-meta">
                    <span>{ETIQUETAS_TIPO[IDIOMA][item.tipo]}</span>
                    <span>{item.medio} · {formatearFecha(item.fecha, IDIOMA)}</span>
                  </span>
                  <span className="pr-titulo">{item.titulo[IDIOMA]}</span>
                  {item.resumen[IDIOMA] && <span className="pr-texto">{item.resumen[IDIOMA]}</span>}
                  {item.credito && <span className="md-credito">{item.credito[IDIOMA]}</span>}
                </a>
                {item.enlace && (
                  <div className="pr-acciones">
                    <a className="tr-boton tr-boton-claro pr-btn" href={item.enlace} target="_blank" rel="noopener noreferrer">{T.medios.ver} ↗</a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <Pie />
      </main>
      <PieLegal />
      <Medicion />
    </div>
  );
}
