import type { MouseEvent } from "react";
import datos from "../../data/otherProjects.json";
import { IDIOMA, T } from "../textos";
import { Medicion, PieLegal, irConTelon } from "../piezas";
import { C, COLORES_CASO, rutaCaso, rutaInicio, rutaProyectos, type ClaveCaso } from "./casos";
import { Cabecera, Pie } from "./Caso";

type Ficha = { id: string; titulo: string; texto: string; rol: string; anio: string; img: string; enlace: string; caso?: ClaveCaso; codigo: string };

const CASOS: Record<string, ClaveCaso> = { bideplus: "bideplus", "gasolinera-plus": "gasolinera-plus" };

const IMAGENES: Record<string, string> = {
  "art-gallery": "/img/trayecto/ygarchive-entrada.webp",
  "portfolio-arquitectura": "/img/trayecto/portada-web.webp",
};

const ORDEN = ["bideplus", "gasolinera-plus", "galdutakoak", "zalbi", "art-gallery", "portfolio-arquitectura", "bide-eta", "gastroaccess", "card-psa-tracker", "glocalium", "rorr-mod"];

const GALDUTAKOAK: Ficha = {
  id: "galdutakoak",
  titulo: C.galdutakoak.titulo,
  texto: T.p3.texto,
  rol: C.galdutakoak.rol,
  anio: "2026",
  img: "/img/trayecto/bermeo-panel.webp",
  enlace: rutaCaso("galdutakoak"),
  caso: "galdutakoak",
  codigo: "https://github.com/Garridoparrayeray/Talde14_Erronka_CIFPZornotzaLHII",
};

const FICHAS: Ficha[] = ORDEN.flatMap((id) => {
  if (id === "galdutakoak") {
    return [GALDUTAKOAK];
  }
  const dato = datos.find((proyecto) => proyecto.id === id);
  if (!dato) {
    return [];
  }
  const caso = CASOS[id];
  let enlace = dato.demoUrl || dato.link || "";
  if (caso) {
    enlace = rutaCaso(caso);
  }
  return [{
    id,
    titulo: dato.title[IDIOMA],
    texto: dato.desc[IDIOMA],
    rol: dato.role[IDIOMA],
    anio: dato.year,
    img: IMAGENES[id] || dato.imageUrl || "",
    enlace,
    caso,
    codigo: dato.link || "",
  }];
});

const tarjetaProyecto = (ficha: Ficha, posicion: number) => {
  let carga: "eager" | "lazy" = "lazy";
  if (posicion < 3) {
    carga = "eager";
  }
  let accion = C.proyectos.visitar;
  let destino: "_blank" | undefined = "_blank";
  let relacion: string | undefined = "noopener noreferrer";
  let alPulsar: ((evento: MouseEvent<HTMLAnchorElement>) => void) | undefined;
  if (ficha.caso) {
    const caso = ficha.caso;
    accion = C.comun.verCaso;
    destino = undefined;
    relacion = undefined;
    alPulsar = (evento) => irConTelon(evento, COLORES_CASO[caso]);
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
        <span className="pr-accion">{accion}</span>
      </a>
      {ficha.codigo && ficha.codigo !== ficha.enlace && (
        <a className="pr-codigo" href={ficha.codigo} target="_blank" rel="noopener noreferrer">
          {C.proyectos.codigo}
        </a>
      )}
    </li>
  );
};

export default function Proyectos() {
  return (
    <div className="tr cs">
      <Cabecera volver={rutaInicio("#parada-8")} rutaIdioma={(codigo) => rutaProyectos(codigo)} />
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
