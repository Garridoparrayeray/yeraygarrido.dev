import type { ReactNode } from "react";
import { enlaceContacto } from "../Carta";
import { Cuando } from "../Cuando";
import { loc } from "../idioma";
import { forma } from "../medida";
import { ESCRITO, REDES, TELE, formatearFecha, type Aparicion } from "../medios";
import { Enlace, Enlaces, Foto, Nota } from "../piezas";
import { APPS } from "../proyectos";
import { pagina, ruta } from "../rutas";
import { T } from "../textos";

// El titular tal como se publicó, con una parte subrayada
function Titular({ item }: { item: Aparicion }) {
  const entero = item.titular || item.titulo;
  const corte = entero.indexOf(item.resalta || "\n");
  let dentro: ReactNode = entero;
  if (corte >= 0 && item.resalta) {
    dentro = <>{entero.slice(0, corte)}<mark>{item.resalta}</mark>{entero.slice(corte + item.resalta.length)}</>;
  }
  return <blockquote lang={item.lengua} cite={item.enlace}>{dentro}</blockquote>;
}

export function Medios() {
  return (
    <main className="pag medios">
      <h1>{loc(pagina("medios").nombre)}</h1>
      {TELE.map((item) => (
        <section key={item.id} className="emision">
          {item.imagen && <div className="marco"><Foto src={item.imagenGrande || item.imagen} alt={item.titulo} ansiosa /></div>}
          <div>
            <p><i aria-hidden="true" /><Cuando item={item} /></p>
            <h2>{item.medio}</h2>
            <p>{item.titulo}</p>
            <Enlaces>
              {item.enlace && <Enlace href={item.enlace}>{T.medios.verlo}</Enlace>}
              {APPS.filter(({ app }) => item.productos?.includes(app!.id)).map((p) => <Enlace key={p.clave} href={ruta(p.clave)}>{T.medios.conocer(p.nombre)}</Enlace>)}
            </Enlaces>
          </div>
        </section>
      ))}
      {ESCRITO.length > 0 && (
        <div className="tramo">
          <h2>{T.medios.enPrensa}</h2>
          {ESCRITO.map((item) => (
            <article key={item.id} className="recorte sube">
              <div>
                <p className="de"><strong>{item.medio}</strong> {formatearFecha(item.fecha)}</p>
                <Titular item={item} />
                {item.traduccion && <p className="entra">{item.traduccion}</p>}
                {item.enlace && <Enlaces><Enlace href={item.enlace}>{T.medios.leer(item.medio)}</Enlace></Enlaces>}
              </div>
              {item.imagen && <figure><div className="marco fija" style={forma(item.imagen)}><Foto src={item.imagen} alt={item.titulo} ver /></div>{item.credito && <figcaption>{item.credito}</figcaption>}</figure>}
            </article>
          ))}
        </div>
      )}
      {REDES.length > 0 && (
        <div className="tramo">
          <h2>{T.medios.redes}</h2>
          <div className="apar">{REDES.map((item) => (
            <a key={item.id} href={item.enlace} target="_blank" rel="noopener" style={forma(item.imagen)}>
              {item.imagen && <div className="marco fija"><Foto src={item.imagen} /></div>}
              <strong>{item.titulo}</strong>
              <span>{formatearFecha(item.fecha)}</span>
              {item.credito && <small>{item.credito}</small>}
            </a>
          ))}</div>
        </div>
      )}
      <Nota titulo={T.medios.cierre} texto={T.medios.cierreTexto}><Enlace href={enlaceContacto("prensa")}>{T.inicio.escribirme}</Enlace></Nota>
    </main>
  );
}
