import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import datos from "../../data/otherProjects.json";
import { IDIOMA, T } from "../textos";
import { Medicion, PieLegal, irConTelon } from "../piezas";
import { C, COLORES_CASO, rutaCaso, rutaInicio, rutaProyectos, type ClaveCaso } from "./casos";
import { Cabecera, Pie } from "./Caso";

gsap.registerPlugin(ScrollTrigger);

type Ficha = { id: string; titulo: string; texto: string; rol: string; anio: string; img: string; enlace: string; demo: string; caso?: ClaveCaso; codigo: string };

const CASOS: Record<string, ClaveCaso> = { bideplus: "bideplus", "gasolinera-plus": "gasolinera-plus", "art-gallery": "ygarchive" };

const IMAGENES: Record<string, string> = {
  "art-gallery": "/img/trayecto/ygarchive-entrada.webp",
  "portfolio-arquitectura": "/img/trayecto/portada-web.webp",
};

const ORDEN = ["plusa", "bideplus", "gasolinera-plus", "galdutakoak", "zalbi", "art-gallery", "portfolio-arquitectura", "gastroaccess", "card-psa-tracker", "glocalium", "rorr-mod"];

const PLUSA: Ficha = {
  id: "plusa",
  titulo: C.plusa.titulo,
  texto: C.plusa.entrada,
  rol: C.plusa.rol,
  anio: "2026",
  img: "/img/trayecto/plusa-web.webp",
  enlace: rutaCaso("plusa"),
  demo: "https://plusa.es/",
  caso: "plusa",
  codigo: "",
};

const GALDUTAKOAK: Ficha = {
  id: "galdutakoak",
  titulo: C.galdutakoak.titulo,
  texto: T.p3.texto,
  rol: C.galdutakoak.rol,
  anio: "2026",
  img: "/img/trayecto/bermeo-panel.webp",
  enlace: rutaCaso("galdutakoak"),
  demo: "",
  caso: "galdutakoak",
  codigo: "https://github.com/Garridoparrayeray/Talde14_Erronka_CIFPZornotzaLHII",
};

const FICHAS: Ficha[] = ORDEN.flatMap((id) => {
  if (id === "plusa") {
    return [PLUSA];
  }
  if (id === "galdutakoak") {
    return [GALDUTAKOAK];
  }
  const dato = datos.find((proyecto) => proyecto.id === id);
  if (!dato) {
    return [];
  }
  const caso = CASOS[id];
  const demo = dato.demoUrl || "";
  const codigo = dato.link || "";
  let enlace = demo || codigo;
  if (caso) {
    enlace = rutaCaso(caso);
  }
  let img = IMAGENES[id] || dato.imageUrl || "";
  if (!img && Array.isArray(dato.images) && dato.images.length > 0) {
    img = dato.images[0];
  }
  return [{
    id,
    titulo: dato.title[IDIOMA],
    texto: dato.desc[IDIOMA],
    rol: dato.role[IDIOMA],
    anio: dato.year,
    img,
    enlace,
    demo,
    caso,
    codigo,
  }];
});

const tarjetaProyecto = (ficha: Ficha, posicion: number) => {
  let carga: "eager" | "lazy" = "lazy";
  if (posicion < 3) {
    carga = "eager";
  }
  let destino: "_blank" | undefined = "_blank";
  let relacion: string | undefined = "noopener noreferrer";
  let alPulsar: ((evento: MouseEvent<HTMLAnchorElement>) => void) | undefined;
  if (ficha.caso) {
    const caso = ficha.caso;
    destino = undefined;
    relacion = undefined;
    alPulsar = (evento) => irConTelon(evento, COLORES_CASO[caso]);
  }
  const soloCodigo = !ficha.caso && !ficha.demo && Boolean(ficha.codigo);
  let textoPrincipal = C.proyectos.visitar;
  if (ficha.caso) {
    textoPrincipal = C.comun.verCaso;
  }
  return (
    <li key={ficha.id} className="pr-ficha">
      <a className="pr-enlace" href={ficha.enlace} target={destino} rel={relacion} onClick={alPulsar}>
        <span className="pr-imagen">
          {ficha.img && <img src={ficha.img} alt="" loading={carga} decoding="async" />}
          {!ficha.img && <span className="pr-sin-imagen">{ficha.titulo}</span>}
        </span>
        <span className="pr-meta">
          <span>{ficha.anio}</span>
          <span>{ficha.rol}</span>
        </span>
        <span className="pr-titulo">{ficha.titulo}</span>
        <span className="pr-texto">{ficha.texto}</span>
      </a>
      <div className="pr-acciones">
        {!soloCodigo && ficha.enlace && (
          <a className="tr-boton tr-boton-claro pr-btn" href={ficha.enlace} target={destino} rel={relacion} onClick={alPulsar}>
            {textoPrincipal}
          </a>
        )}
        {ficha.caso && !ficha.codigo && ficha.demo && (
          <a className="tr-boton tr-boton-borde pr-btn" href={ficha.demo} target="_blank" rel="noopener noreferrer">
            {C.proyectos.visitar}
          </a>
        )}
        {ficha.codigo && (
          <a className="tr-boton tr-boton-borde pr-btn" href={ficha.codigo} target="_blank" rel="noopener noreferrer">
            {C.proyectos.codigo}
          </a>
        )}
      </div>
    </li>
  );
};

export default function Proyectos() {
  const raiz = useRef<HTMLDivElement>(null);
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
      gsap.utils.toArray<HTMLElement>(".pr-ficha", el).forEach((ficha, i) => {
        gsap.from(ficha, {
          autoAlpha: 0,
          y: 24,
          duration: 0.65,
          delay: (i % 3) * 0.07,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: ficha, start: "top 92%", once: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div className="tr cs" ref={raiz}>
      <Cabecera volver={rutaInicio("#proyectos")} rutaIdioma={(codigo) => rutaProyectos(codigo)} />
      <main className="cs-main">
        <header className="pr-cabeza">
          <h1 className="tr-titulo cs-titulo">{C.proyectos.titulo}</h1>
          <p className="tr-texto">{C.proyectos.entrada}</p>
        </header>
        <ul className="pr-lista">
          {FICHAS.map((ficha, posicion) => tarjetaProyecto(ficha, posicion))}
        </ul>
        <Pie />
      </main>
      <PieLegal />
      <Medicion />
    </div>
  );
}
