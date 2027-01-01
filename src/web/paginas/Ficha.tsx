import { Cuando } from "../Cuando";
import { Directo } from "../Directo";
import { conMiles, loc } from "../idioma";
import { Nombre, Rotor, Rueda } from "../logo";
import { forma } from "../medida";
import { APARICIONES } from "../medios";
import { Acciones, Carril, Foto, Movil } from "../piezas";
import { FAMILIA, siguiente, type Proyecto } from "../proyectos";
import { ruta } from "../rutas";
import { T } from "../textos";
import { useUso, usoDe } from "../uso";

const Pasos = ({ titulo, pasos }: { titulo: string; pasos: Proyecto["nace"] }) => (
  <div className="tramo"><h2>{titulo}</h2><ul className="pasos sin">{pasos.map((paso) => <li key={loc(paso.titulo)}><h3>{loc(paso.titulo)}</h3><p>{loc(paso.texto)}</p></li>)}</ul></div>
);

// La página de un proyecto. Cada parte sale si su archivo trae los datos: pantallas, cifras, qué hace, más fotos…
export function Ficha({ p }: { p: Proyecto }) {
  const uso = usoDe(useUso(), p);
  const otro = siguiente(p);
  const pieza = FAMILIA.find(({ pagina }) => pagina === p.clave);
  const alt = `${T.ficha.pantalla} ${p.nombre}`;
  // Cada pantalla se llama como lo que enseña: «Cómo llegar. Pantalla de Bide+»
  const nombrar = (src: string) => [loc(p.hace?.find(({ pantalla }) => pantalla === src)?.titulo), alt].filter(Boolean).join(". ");
  const cuentan = APARICIONES.filter(({ productos }) => p.app && productos?.includes(p.app.id));
  let clase = "";
  if (p.nombre.length > 9) {
    clase = "largo";
  }
  const cifras = (p.cifras || []).map(({ valor, texto }) => [loc(valor), loc(texto)]);
  if (p.familia) {
    const publicadas = FAMILIA.filter(({ pagina }) => pagina).length;
    cifras.unshift([String(publicadas), T.plusa.publicadas], [String(FAMILIA.length - publicadas), T.plusa.enCamino]);
  }
  if (uso) {
    let usuarios = T.ficha.usuarios;
    if (p.familia) {
      usuarios = T.ficha.sumando;
    }
    cifras.unshift([conMiles(uso.visitors), usuarios], [conMiles(uso.visits), T.ficha.visitas]);
  }
  return (
    <main className="pag" data-punto={p.clave}>
      <div className="cabe">
        <div><h1 className={clase}><Nombre de={p.nombre} /></h1><p className="entra">{loc(p.lema)}</p></div>
        <Acciones p={p} />
      </div>
      {p.familia && <div className="lamina familia"><Rueda /></div>}
      {p.moviles && <div className="lamina apps" style={{ background: p.fondo }}>{pieza && <Rotor encendida={pieza.sitio} color={p.luz} clase="emblema" apagada={0.3} />}<Carril fotos={p.moviles.map((src) => ({ src, alt: nombrar(src) }))} /></div>}
      {p.web && <div className="lamina ancha" data-grupo="" style={{ background: p.fondo }}><div className="web"><Foto src={p.web} alt={alt} ansiosa ver /></div>{p.movil && <Movil src={p.movil} clase="junto-a" alt={alt} ver />}</div>}
      {cifras.length > 0 && <div className="cifras">{cifras.map(([valor, texto]) => <p key={texto}><b>{valor}</b><span>{texto}</span></p>)}</div>}
      {uso && <p className="fino">{T.ficha.periodo}</p>}
      {p.directo && <Directo de={p.directo} />}
      <div className="tramo que"><h2>{T.ficha.que}</h2><p className="entra">{loc(p.que)}</p></div>
      {p.hace && (
        <div className="tramo">
          <h2>{T.ficha.hace}</h2>
          <div className="hace-app">
            <ol data-grupo="">{p.hace.map(({ titulo, texto, pantalla }) => (
              <li key={pantalla}><h3>{loc(titulo)}</h3><p>{loc(texto)}</p><div className="solo-movil"><Movil src={pantalla} alt={loc(titulo)} ver /></div></li>
            ))}</ol>
            <div className="fijo" aria-hidden="true"><div className="movil grande">{p.hace.map(({ pantalla }, i) => <img key={pantalla} src={pantalla} alt="" className={i === 0 ? "on" : ""} loading="lazy" decoding="async" />)}</div></div>
          </div>
        </div>
      )}
      <Pasos titulo={T.ficha.nace} pasos={p.nace} />
      {p.hecha && <Pasos titulo={T.ficha.hecha} pasos={p.hecha} />}
      {cuentan.length > 0 && (
        <div className="tramo">
          <h2>{T.ficha.cuentan}</h2>
          <div className="apar">{cuentan.map((item) => (
            <a key={item.id} href={ruta("medios")} style={forma(item.imagen)}>
              {item.imagen && <div className="marco fija"><Foto src={item.imagen} /></div>}
              <strong>{item.medio}</strong>
              <span>{item.titulo}</span>
              <small><Cuando item={item} /></small>
            </a>
          ))}</div>
        </div>
      )}
      {p.mas && <div className="mas" data-grupo="">{p.mas.map((src) => <div key={src} className="marco fija" style={forma(src)}><Foto src={src} alt={loc(p.masAlt) || alt} ver /></div>)}</div>}
      {p.donde && <div className="nota"><h2>{T.ficha.prueba}</h2><div><p className="entra">{loc(p.donde)}</p><Acciones p={p} /></div></div>}
      <a className="otro" href={ruta(otro.clave)}><span>{T.ficha.siguiente}</span><strong><Nombre de={otro.nombre} /></strong></a>
    </main>
  );
}
