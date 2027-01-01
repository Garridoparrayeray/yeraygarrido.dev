import otros from "../../data/otherProjects.json?campos=id,title,desc,year,link,demoUrl,enWeb&lista";
import { conMiles, loc, type Texto } from "../idioma";
import { Nombre } from "../logo";
import { Enlace, Enlaces, Foto } from "../piezas";
import { PROYECTOS, type Proyecto } from "../proyectos";
import { EN_MARCHA } from "../recorrido";
import { pagina, ruta } from "../rutas";
import { T } from "../textos";
import { useUso, usoDe } from "../uso";

function Filas({ grupo }: { grupo: Proyecto["grupo"] }) {
  const uso = useUso();
  const fila = (p: Proyecto) => {
    const cifras = usoDe(uso, p);
    let dato = p.ano;
    if (cifras) {
      dato = `${conMiles(cifras.visitors)} ${T.proyectos.alMes}`;
    }
    return <li key={p.clave}><a href={ruta(p.clave)}><Foto src={p.foto} /><strong><Nombre de={p.nombre} /></strong><span>{loc(p.lema)}</span><span>{dato}</span></a></li>;
  };
  return <ul className="gran tres fotos-fila">{PROYECTOS.filter((p) => p.grupo === grupo).map(fila)}</ul>;
}

// Trabajos sin página propia (src/data/otherProjects.json). Con «enWeb: false» no se enseñan.
const OTROS = (otros as { id: string; title: Texto; desc: Texto; year: string; link?: string; demoUrl?: string; enWeb?: boolean }[]).filter((p) => p.enWeb !== false);

export function Proyectos() {
  return (
    <main className="pag">
      <h1>{loc(pagina("proyectos").nombre)}</h1>
      <div className="tramo"><h2>{T.proyectos.mios}</h2><Filas grupo="propio" /></div>
      <div className="tramo"><h2>{T.proyectos.otros}</h2><Filas grupo="cliente" /></div>
      <div className="tramo">
        <h2>{T.proyectos.marcha}</h2>
        <ul className="gran tres">{EN_MARCHA.map((h) => <li key={loc(h.titulo)}><a href={ruta("recorrido")} className="no"><strong><Nombre de={loc(h.titulo)} /></strong><span>{loc(h.texto)}</span><span>{T.proyectos.pronto}</span></a></li>)}</ul>
      </div>
      <div className="tramo">
        <h2>{T.proyectos.mas}</h2>
        <ul className="pasos sin">{OTROS.map((p) => (
          <li key={p.id}>
            <h3>{loc(p.title)}<small>{p.year}</small></h3>
            <div>
              <p>{loc(p.desc)}</p>
              <Enlaces>
                {p.demoUrl && <Enlace href={p.demoUrl}>{T.ficha.visitar}</Enlace>}
                {p.link && <Enlace href={p.link}>{T.proyectos.codigo}</Enlace>}
              </Enlaces>
            </div>
          </li>
        ))}</ul>
      </div>
    </main>
  );
}
