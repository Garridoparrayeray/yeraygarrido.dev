import { enlaceContacto } from "../Carta";
import { loc } from "../idioma";
import { Enlace, Foto, Nota } from "../piezas";
import { HITOS, claseHito, cuandoHito, tituloHito } from "../recorrido";
import { pagina, ruta } from "../rutas";
import { T } from "../textos";

export function Recorrido() {
  return (
    <main className="pag">
      <div className="camino">
        <div>
          <h1 className="largo">{loc(pagina("recorrido").nombre)}</h1>
          <p className="entra">{T.recorrido.entrada}</p>
          <div className="testigo" aria-hidden="true">{HITOS.map((hito, i) => hito.foto && <img key={i} src={hito.foto} data-hito={i} alt="" fetchPriority="low" decoding="async" />)}</div>
        </div>
        <ol className="linea-t" data-grupo="">
          <li className="hecho" aria-hidden="true" />
          {HITOS.map((hito, i) => (
            <li key={i} className={claseHito(hito)}>
              <b>{cuandoHito(hito)}</b><strong>{tituloHito(hito)}</strong>
              <p>{loc(hito.texto)} {hito.pagina && <a className="enl chico" href={ruta(hito.pagina)}>{T.recorrido.mas}</a>}</p>
              {hito.foto && <figure className="suya"><Foto src={hito.foto} alt={tituloHito(hito)} ver />{hito.credito && <figcaption>{hito.credito}</figcaption>}</figure>}
            </li>
          ))}
        </ol>
      </div>
      <Nota titulo={T.recorrido.aviso} texto={T.recorrido.avisoTexto}><Enlace href={enlaceContacto("aviso")}>{T.recorrido.avisame}</Enlace></Nota>
    </main>
  );
}
