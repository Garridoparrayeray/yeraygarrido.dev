import type { CSSProperties } from "react";
import { barras, nota } from "../../data/investigacion.json";
import papeles from "../../data/papers.json?campos=slug,title,year,enWeb&lista";
import { loc, porcentaje, type Texto } from "../idioma";
import { Enlace, Enlaces } from "../piezas";
import { pagina } from "../rutas";
import { T } from "../textos";

// Del más antiguo al más reciente. «enWeb» es el título corto y traducido; si falta, sale el original.
const TRABAJOS = (papeles as { slug: string; title: Texto; year: string; enWeb?: Texto }[]).slice().reverse();

export function Investigacion() {
  return (
    <main className="pag">
      <h1 className="largo">{loc(pagina("investigacion").nombre)}</h1>
      <p className="entra">{T.investigacion.entrada}</p>
      <div className="tramo sube">
        <h2>{T.investigacion.pregunta}</h2>
        <ul className="barras">{barras.map(({ nombre, valor }) => <li key={loc(nombre)}><span>{loc(nombre)}</span><i style={{ "--v": `${valor}%` } as CSSProperties}>{porcentaje(valor)}</i></li>)}</ul>
        <p className="fino">{loc(nota)}</p>
      </div>
      <div className="tramo">
        <h2>{T.investigacion.trabajos}</h2>
        <ul className="filas">{TRABAJOS.map((papel) => <li key={papel.slug}><a href={`/papers/${papel.slug}/`}><strong>{loc(papel.enWeb || papel.title)}</strong><span>{papel.year}</span></a></li>)}</ul>
        <Enlaces><Enlace href="/papers/">{T.investigacion.archivo}</Enlace></Enlaces>
      </div>
    </main>
  );
}
